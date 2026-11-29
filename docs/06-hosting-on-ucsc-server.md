# Hosting Pahasara Web on a UCSC Server

_27 November 2026 · Self-hosted alternative to [05-hosting-on-vercel.md](05-hosting-on-vercel.md). Everything runs with Docker on one Linux server._

## The setup

```
 Internet ──▶ pahasara.ucsc.cmb.ac.lk ──▶ UCSC server (Ubuntu + Docker)
                                          ┌──────────────────────────────────────────────┐
                                          │ caddy   :80/:443  HTTPS (Let's Encrypt, auto)  │
                                          │   │                                           │
                                          │   ▼                                           │
                                          │ app     127.0.0.1:3000  Next.js + Payload CMS  │──▶ volume "media" (photos)
                                          │   │     (migrations run on start)             │
                                          │   ▼                                           │
                                          │ db      Postgres 17 (not exposed)              │──▶ volume "pgdata"
                                          │                                               │
                                          │ tools   on demand: seed / migrate / reset-pw   │
                                          └──────────────────────────────────────────────┘
                                          nightly: deploy/backup.sh → /var/backups/pahasara (+ off-site copy)
```

Everything needed is already in the repo (`app/`):

| File | Purpose |
|---|---|
| `Dockerfile` | Builds the site into a small production image. The `builder` stage doubles as the `tools` image |
| `docker-compose.prod.yml` | `db` + `app` + `caddy` (profile `https`) + `tools` (profile `tools`) |
| `deploy/pahasara.sh` | Wrapper: `docker compose` with `.env.production` and the prod compose file |
| `deploy/Caddyfile` | HTTPS + security headers, proxies to the app |
| `deploy/backup.sh` | Nightly database dump + photo archive, keeps 14 days |
| `.env.production.example` | Every setting the server needs |

**Compared with Vercel:** the hosting is free, all data stays at UCSC, and there are no photo or storage limits apart from the disk. But **you** handle updates, backups and uptime, and email still needs a provider (step 9).

---

## 1. Ask UCSC IT for the server

Send this to UCSC's network / systems team (adjust as needed):

> **Request: hosting for the Pahasara (UCSC Media Unit) website**
> - **VM:** Ubuntu Server **26.04 LTS** (24.04 LTS is also fine), **2 vCPU, 4 GB RAM** (+2 GB swap), **40 GB disk** (photos grow over time). Node.js isn't needed on the server: the app runs in Docker on Node 26 LTS
> - **Access:** SSH with key authentication for 2 Pahasara admins, with `sudo`
> - **Network:** a public IP (or publication through UCSC's reverse proxy), with inbound **80 and 443** open. Outbound internet for updates, Docker images, npm and Google Fonts. If outbound goes through a proxy, please share its address
> - **DNS:** `pahasara.ucsc.cmb.ac.lk` → **A record** to the server's public IP (it currently points to the Freshers' Meet app)
> - **Email (optional):** either an SMTP relay we may send from, or DNS records for an email provider (Resend) on `pahasara.ucsc.cmb.ac.lk`
> - **Backups:** whether VM snapshots are taken, and how often

Ask IT which **HTTPS option** they prefer:
- **Option A (most common):** the server is public and **Caddy** on the server gets the certificate automatically.
- **Option B:** UCSC's own reverse proxy / load balancer handles HTTPS and forwards to the server's port 3000. Then you don't run Caddy.

---

## 2. Prepare the server (once)

SSH in (`ssh <user>@<server-ip>`), then:

```bash
# Updates + automatic security updates
sudo apt-get update && sudo apt-get -y upgrade
sudo apt-get install -y unattended-upgrades git ufw
sudo dpkg-reconfigure -plow unattended-upgrades

# Firewall: SSH + web only
sudo ufw allow OpenSSH
sudo ufw allow 80,443/tcp
sudo ufw enable
```

Install Docker Engine + the compose plugin (official Docker repository):

```bash
sudo apt-get install -y ca-certificates curl
sudo install -m 0755 -d /etc/apt/keyrings
sudo curl -fsSL https://download.docker.com/linux/ubuntu/gpg -o /etc/apt/keyrings/docker.asc
sudo chmod a+r /etc/apt/keyrings/docker.asc
echo "deb [arch=$(dpkg --print-architecture) signed-by=/etc/apt/keyrings/docker.asc] https://download.docker.com/linux/ubuntu $(. /etc/os-release && echo "$VERSION_CODENAME") stable" \
  | sudo tee /etc/apt/sources.list.d/docker.list > /dev/null
sudo apt-get update
sudo apt-get install -y docker-ce docker-ce-cli containerd.io docker-buildx-plugin docker-compose-plugin
sudo usermod -aG docker "$USER"   # then log out and back in
docker compose version
```

> ⚠ Docker's published ports bypass `ufw`. That's why the stack publishes **only** 80/443 (Caddy) publicly. The app listens on `127.0.0.1` only, and the database isn't published at all.

**If the server has only 4 GB RAM**, add swap so the build doesn't run out of memory:
```bash
sudo fallocate -l 2G /swapfile && sudo chmod 600 /swapfile && sudo mkswap /swapfile && sudo swapon /swapfile
echo '/swapfile none swap sw 0 0' | sudo tee -a /etc/fstab
```

---

## 3. Get the code onto the server

**With GitHub** (recommended): create a read-only **deploy key** for the repo.
```bash
ssh-keygen -t ed25519 -f ~/.ssh/pahasara_deploy -N ""
cat ~/.ssh/pahasara_deploy.pub    # add in GitHub → repo → Settings → Deploy keys (read-only)
printf 'Host github.com\n  IdentityFile ~/.ssh/pahasara_deploy\n' >> ~/.ssh/config
sudo mkdir -p /opt/pahasara-web && sudo chown "$USER" /opt/pahasara-web
git clone git@github.com:<org>/pahasara-web.git /opt/pahasara-web
```

**Without GitHub:** on your laptop run `git bundle create pahasara.bundle --all`, copy it with `scp`, then `git clone pahasara.bundle /opt/pahasara-web` on the server.

---

## 4. Configure

```bash
cd /opt/pahasara-web/app
cp .env.production.example .env.production
chmod 600 .env.production
openssl rand -hex 24      # → POSTGRES_PASSWORD
openssl rand -base64 48   # → PAYLOAD_SECRET
nano .env.production
```

Fill in:
- `SITE_DOMAIN`, `NEXT_PUBLIC_SITE_URL` (with `https://`)
- `POSTGRES_PASSWORD`, `PAYLOAD_SECRET`
- `SEED_SUPERADMIN_EMAIL=2024is105@stu.ucsc.cmb.ac.lk` and `SEED_SUPERADMIN_NAME=Induwara Uthsara`

Save the passwords and the secret in the club password vault.

---

## 5. Start the site

```bash
cd /opt/pahasara-web/app
chmod +x deploy/*.sh

# Option A (Caddy does HTTPS):
./deploy/pahasara.sh --profile https up -d --build

# Option B (UCSC's proxy does HTTPS → forwards to <server>:3000):
./deploy/pahasara.sh up -d --build
```

The first build takes about 5–10 minutes. Then:

```bash
./deploy/pahasara.sh ps            # all "running" / "healthy"
./deploy/pahasara.sh logs -f app   # first start shows the migration being applied
```

Open `https://pahasara.ucsc.cmb.ac.lk`. The site loads but is empty.

> **Option B:** the app is bound to `127.0.0.1:3000`. If UCSC's proxy is on another machine, change the `app` ports line in `docker-compose.prod.yml` to `'3000:3000'`. Then ask IT to allow port 3000 **only from the proxy's IP** (`sudo ufw allow from <proxy-ip> to any port 3000`).

---

## 6. Load content and create your account (once)

```bash
./deploy/pahasara.sh run --rm tools seed
./deploy/pahasara.sh run --rm tools reset-password -- 2024is105@stu.ucsc.cmb.ac.lk
```

- The seed loads the 9 avenues, the 2026/27 team, 16 events and the hero slideshow, with the photos from `docs/assets-from-intro-deck`.
- The second command prints your password. Sign in at `/admin` and change it.

---

## 7. Updating the site

On your laptop: make changes, and if you changed collections run `npm run migrate:create -- <name>`. Commit and push. Then on the server:

```bash
cd /opt/pahasara-web && git pull
cd app && ./deploy/pahasara.sh --profile https up -d --build   # (Option B: without --profile https)
docker image prune -f
```

New migrations are applied automatically when the app restarts.

---

## 8. Backups (set this up on day one)

```bash
sudo mkdir -p /var/backups/pahasara && sudo chown "$USER" /var/backups/pahasara
/opt/pahasara-web/app/deploy/backup.sh          # test once
crontab -e
# add:
15 2 * * * /opt/pahasara-web/app/deploy/backup.sh >> /var/log/pahasara-backup.log 2>&1
```

This makes a database dump plus a photo archive every night at 02:15 and keeps 14 days.

**Off-site copy:** backups on the same server die with the server. Copy them weekly to the club Google Drive (e.g. `rclone sync /var/backups/pahasara gdrive:pahasara-backups`), or ask IT to include `/var/backups/pahasara` in their backups.

**Restore** (test once per semester):
```bash
cd /opt/pahasara-web/app
./deploy/pahasara.sh exec -T db sh -c 'pg_restore -U "$POSTGRES_USER" -d "$POSTGRES_DB" --clean --if-exists' < /var/backups/pahasara/db-YYYYMMDD-HHMM.dump
docker run --rm -v pahasara_media:/media -v /var/backups/pahasara:/backup alpine tar xzf /backup/media-YYYYMMDD-HHMM.tar.gz -C /media
./deploy/pahasara.sh restart app
```

---

## 9. Email

Account invites, verification and "review needed" emails need an email service. Pick one:
- **Resend:** create an account with the club email, and add the domain `pahasara.ucsc.cmb.ac.lk`. UCSC IT adds the DNS records Resend shows. Then set `RESEND_API_KEY` in `.env.production` and run `./deploy/pahasara.sh up -d`.
- **UCSC's SMTP relay**, if IT offers one: the app would need Payload's SMTP adapter (`@payloadcms/email-nodemailer`), a small code change.

**Until email works:** create the account in `/admin`, then run `./deploy/pahasara.sh run --rm tools reset-password -- <their email>`. That verifies the account and gives a one-time password to hand over in person.

---

## 10. Day-to-day

| Task | Command (from `/opt/pahasara-web/app`) |
|---|---|
| Status | `./deploy/pahasara.sh ps` |
| Logs | `./deploy/pahasara.sh logs -f app` (or `db`, `caddy`) |
| Restart | `./deploy/pahasara.sh restart app` |
| Lost password | `./deploy/pahasara.sh run --rm tools reset-password -- <email>` |
| Database shell | `./deploy/pahasara.sh exec db psql -U pahasara pahasara` |
| Disk usage | `df -h` and `docker system df` |
| After a reboot | Nothing: containers use `restart: unless-stopped` and Docker starts on boot |
| Uptime alerts | Free monitor (e.g. UptimeRobot) on the homepage, alerting the Web avenue head |

## Security checklist
- [ ] SSH: key login only (`PasswordAuthentication no` in `/etc/ssh/sshd_config`), at least 2 admins' keys
- [ ] `ufw` enabled with only 22/80/443 open. The database is never published
- [ ] `.env.production` is `chmod 600`, not in git, and copied into the password vault
- [ ] Unattended security upgrades on; run `docker compose pull` + rebuild monthly
- [ ] Nightly backups running, with an off-site copy and a restore test each semester
- [ ] At each AGM: rotate `PAYLOAD_SECRET` and `POSTGRES_PASSWORD`, remove old admins' SSH keys, update `HANDOVER.md`

## Troubleshooting

| Symptom | Fix |
|---|---|
| Build stops with `JavaScript heap out of memory` / killed | Add swap (step 2), or build the image on a bigger machine and copy it over (`docker save` / `docker load`) |
| Build fails downloading fonts or packages | Outbound internet is blocked. Ask IT for the proxy and configure it for Docker (`/etc/systemd/system/docker.service.d/http-proxy.conf`) |
| Caddy can't get a certificate | DNS doesn't point at the server yet, or 80/443 aren't reachable from the internet. Check `./deploy/pahasara.sh logs caddy` |
| `Set POSTGRES_PASSWORD in .env.production` | The file is missing or the value is empty. Always use `./deploy/pahasara.sh`, not plain `docker compose` |
| Admin login fails with 403 / CSRF | `NEXT_PUBLIC_SITE_URL` must exactly match the address in the browser (https, no trailing slash). Change it and rebuild (`up -d --build`), because it's baked in at build time |
| Changed the database password, and now the app can't connect | Postgres keeps the password from the **first** start. Change it inside the database too: `ALTER USER pahasara PASSWORD '...'` |
