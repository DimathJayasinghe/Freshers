#!/usr/bin/env sh
# Nightly backup of the database and uploaded photos.
# Run from cron (see docs/06-hosting-on-ucsc-server.md):
#   15 2 * * * /opt/pahasara-web/app/deploy/backup.sh >> /var/log/pahasara-backup.log 2>&1
set -eu
cd "$(dirname "$0")/.."

DEST="${BACKUP_DIR:-/var/backups/pahasara}"
KEEP_DAYS="${KEEP_DAYS:-14}"
STAMP="$(date +%Y%m%d-%H%M)"
mkdir -p "$DEST"

echo "[$(date)] backing up to $DEST"

# 1. Database (compressed custom format; restore with pg_restore)
./deploy/pahasara.sh exec -T db sh -c 'pg_dump -U "$POSTGRES_USER" -d "$POSTGRES_DB" -Fc' > "$DEST/db-$STAMP.dump"

# 2. Uploaded photos (the "media" volume)
docker run --rm -v pahasara_media:/media:ro -v "$DEST":/backup alpine \
  tar czf "/backup/media-$STAMP.tar.gz" -C /media .

# 3. Keep the last KEEP_DAYS days
find "$DEST" -type f \( -name 'db-*.dump' -o -name 'media-*.tar.gz' \) -mtime +"$KEEP_DAYS" -delete

echo "[$(date)] done: db-$STAMP.dump, media-$STAMP.tar.gz"
