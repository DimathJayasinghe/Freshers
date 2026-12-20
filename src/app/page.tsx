import Image from "next/image";
import Navbar from "@/components/Navbar";
import Marquee from "@/components/Marquee";
import ScrollReveal from "@/components/ScrollReveal";
import CursorGrid from "@/components/CursorGrid";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* ===== HERO ===== */}
      <section className="hero" id="hero">
        <div className="hero-grid" />
        <CursorGrid />
        <div className="container">
          <div className="hero-content">
            <ScrollReveal direction="up" delay={0}>
              <div className="hero-badge">
                <span className="pulse" />
                University of Colombo School of Computing
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={100}>
              <h1>
                We Are<br />
                <span className="gold">Pahasara</span><br />
                <span className="outline">Media Unit</span>
              </h1>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={200}>
              <p className="hero-desc">
                The official media unit of UCSC — capturing moments, crafting stories,
                and bringing campus life to the world through photography, videography,
                graphic design, and content creation.
              </p>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={300}>
              <div className="hero-actions">
                <a href="#services" className="btn-primary">
                  Explore Our Work →
                </a>
                <a href="#about" className="btn-outline">
                  Learn More
                </a>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      <Marquee />

      {/* ===== EXECUTIVE COMMITTEE ===== */}
      <section className="section" id="team">
        <div className="container">
          <ScrollReveal direction="up">
            <div className="section-label">Our Team</div>
            <h2 className="section-title">
              Executive <span className="gold">Committee</span>
            </h2>
            <p className="section-desc">
              The passionate leaders driving Pahasara&apos;s creative vision and
              operations across all media verticals.
            </p>
          </ScrollReveal>
          <div className="exco-grid">
            <ScrollReveal direction="up" delay={0}>
              <div className="exco-card">
                <div className="exco-avatar">👤</div>
                <h3>President</h3>
                <div className="exco-role">Leadership</div>
                <p className="exco-desc">
                  Oversees all Pahasara operations and represents the media unit across university functions.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={100}>
              <div className="exco-card">
                <div className="exco-avatar">👤</div>
                <h3>Vice President</h3>
                <div className="exco-role">Operations</div>
                <p className="exco-desc">
                  Coordinates between sub-teams and ensures smooth execution of all media projects.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={200}>
              <div className="exco-card">
                <div className="exco-avatar">👤</div>
                <h3>Secretary</h3>
                <div className="exco-role">Administration</div>
                <p className="exco-desc">
                  Manages communications, scheduling, and documentation for the media unit.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={300}>
              <div className="exco-card">
                <div className="exco-avatar">👤</div>
                <h3>Treasurer</h3>
                <div className="exco-role">Finance</div>
                <p className="exco-desc">
                  Handles budgeting, sponsorships, and financial planning for events and equipment.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={100}>
              <div className="exco-card">
                <div className="exco-avatar">📷</div>
                <h3>Head of Photography</h3>
                <div className="exco-role">Photography</div>
                <p className="exco-desc">
                  Leads the photography team and manages all photographic coverage and output.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={200}>
              <div className="exco-card">
                <div className="exco-avatar">🎥</div>
                <h3>Head of Videography</h3>
                <div className="exco-role">Videography</div>
                <p className="exco-desc">
                  Directs video production, editing workflows, and cinematic event coverage.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={300}>
              <div className="exco-card">
                <div className="exco-avatar">🎨</div>
                <h3>Head of Design</h3>
                <div className="exco-role">Creative</div>
                <p className="exco-desc">
                  Drives the visual identity, poster designs, and all creative assets.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={400}>
              <div className="exco-card">
                <div className="exco-avatar">✍️</div>
                <h3>Head of Content</h3>
                <div className="exco-role">Editorial</div>
                <p className="exco-desc">
                  Oversees written content, social media strategy, and editorial direction.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== PAST EVENTS ===== */}
      <section className="section" id="events">
        <div className="container">
          <ScrollReveal direction="up">
            <div className="section-label">Past Highlights</div>
            <h2 className="section-title">
              Events We&apos;ve <span className="gold">Covered</span>
            </h2>
            <p className="section-desc">
              A glimpse into the campus events and moments we&apos;ve had the
              privilege of documenting.
            </p>
          </ScrollReveal>
          <div className="events-gallery">
            <ScrollReveal direction="up" delay={0}>
              <div className="event-card">
                <div className="event-thumb">🎓</div>
                <div className="event-body">
                  <div className="event-tag">Flagship</div>
                  <h3>UCSC Freshers&apos; Day</h3>
                  <p>
                    Full media coverage welcoming the newest batch of computing
                    students with photography, live videography, and same-day
                    social media highlights.
                  </p>
                  <div className="event-meta">
                    <span>📸 500+ Photos</span>
                    <span>🎬 3 Videos</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={150}>
              <div className="event-card">
                <div className="event-thumb">💻</div>
                <div className="event-body">
                  <div className="event-tag">Annual</div>
                  <h3>UCSC Hackathon</h3>
                  <p>
                    Behind-the-scenes documentation, participant interviews,
                    time-lapse footage, and social media updates throughout
                    the 24-hour coding marathon.
                  </p>
                  <div className="event-meta">
                    <span>📸 300+ Photos</span>
                    <span>🎬 5 Videos</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={300}>
              <div className="event-card">
                <div className="event-thumb">🎉</div>
                <div className="event-body">
                  <div className="event-tag">Convocation</div>
                  <h3>Graduation Ceremony</h3>
                  <p>
                    Capturing the pride and joy of graduation day with
                    professional photography, cinematic highlights, and
                    celebratory social media content.
                  </p>
                  <div className="event-meta">
                    <span>📸 1000+ Photos</span>
                    <span>🎬 2 Videos</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={100}>
              <div className="event-card">
                <div className="event-thumb">🏆</div>
                <div className="event-body">
                  <div className="event-tag">Sports</div>
                  <h3>Inter-University Championship</h3>
                  <p>
                    Action-packed coverage of sports tournaments and
                    inter-university competitions showcasing UCSC talent
                    and team spirit.
                  </p>
                  <div className="event-meta">
                    <span>📸 400+ Photos</span>
                    <span>🎬 4 Videos</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={250}>
              <div className="event-card">
                <div className="event-thumb">🎤</div>
                <div className="event-body">
                  <div className="event-tag">Cultural</div>
                  <h3>UCSC Cultural Night</h3>
                  <p>
                    Complete coverage of the vibrant cultural showcase featuring
                    performances, decorations, and behind-the-scenes moments
                    from the annual celebration.
                  </p>
                  <div className="event-meta">
                    <span>📸 600+ Photos</span>
                    <span>🎬 3 Videos</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={400}>
              <div className="event-card">
                <div className="event-thumb">🎙️</div>
                <div className="event-body">
                  <div className="event-tag">Seminar</div>
                  <h3>Tech Talk Series</h3>
                  <p>
                    Professional documentation of industry guest lectures,
                    panel discussions, and workshops with full post-production
                    and social media distribution.
                  </p>
                  <div className="event-meta">
                    <span>📸 200+ Photos</span>
                    <span>🎬 6 Videos</span>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== SERVICES ===== */}
      <section className="section" id="services">
        <div className="container">
          <ScrollReveal direction="up">
            <div className="section-label">What We Do</div>
            <h2 className="section-title">
              Crafting <span className="gold">Visual Stories</span><br />
              That Inspire
            </h2>
            <p className="section-desc">
              From event photography to cinematic videography, our team transforms
              ordinary moments into extraordinary visual narratives.
            </p>
          </ScrollReveal>
          <div className="services-grid">
            <ScrollReveal direction="up" delay={0}>
              <div className="service-card">
                <span className="service-number">01</span>
                <div className="service-icon">📷</div>
                <h3>Photography</h3>
                <p>
                  Professional event coverage, portraits, and campus documentation.
                  We freeze moments that tell the UCSC story in every frame.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={100}>
              <div className="service-card">
                <span className="service-number">02</span>
                <div className="service-icon">🎥</div>
                <h3>Videography</h3>
                <p>
                  Cinematic event recap videos, interviews, promotional content, and
                  live-event streaming that captures the energy of campus life.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={200}>
              <div className="service-card">
                <span className="service-number">03</span>
                <div className="service-icon">🎨</div>
                <h3>Graphic Design</h3>
                <p>
                  Eye-catching posters, social media creatives, branding materials,
                  and digital artwork for events and university communications.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={300}>
              <div className="service-card">
                <span className="service-number">04</span>
                <div className="service-icon">✍️</div>
                <h3>Content & Articles</h3>
                <p>
                  Compelling written content, blog posts, press releases, and social
                  media copy that amplifies the voice of UCSC students.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={400}>
              <div className="service-card">
                <span className="service-number">05</span>
                <div className="service-icon">📱</div>
                <h3>Social Media</h3>
                <p>
                  Strategic social media management, content calendars, community
                  engagement, and analytics to grow the UCSC digital presence.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="up" delay={500}>
              <div className="service-card">
                <span className="service-number">06</span>
                <div className="service-icon">🎙️</div>
                <h3>Event Coverage</h3>
                <p>
                  End-to-end media support for university events — from hackathons
                  and freshers to convocations and guest lectures.
                </p>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* ===== ABOUT ===== */}
      <section className="section" id="about">
        <div className="container">
          <div className="about-content">
            <ScrollReveal direction="right">
              <div className="about-visual">
                <div className="about-box">
                  <Image
                    src="/logo-full-dark.png"
                    alt="Pahasara UCSC Media"
                    width={500}
                    height={200}
                    style={{ objectFit: "contain", padding: "32px", position: "relative", zIndex: 2 }}
                  />
                </div>
              </div>
            </ScrollReveal>
            <div>
              <ScrollReveal direction="up">
                <div className="section-label">About Us</div>
                <h2 className="section-title">
                  The <span className="gold">Creative Force</span><br />
                  Behind UCSC
                </h2>
                <p className="section-desc">
                  Pahasara is the official media unit of the University of Colombo
                  School of Computing. We are a passionate student-led team dedicated
                  to documenting campus life, covering events, and telling the stories
                  that shape the UCSC experience.
                </p>
              </ScrollReveal>
              <div className="about-features">
                <ScrollReveal direction="left" delay={0}>
                  <div className="about-feature">
                    <div className="about-check">✓</div>
                    <div>
                      <h4>Student-Led Excellence</h4>
                      <p>
                        Entirely run by UCSC students who bring creativity, technical
                        skill, and passion to every project.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
                <ScrollReveal direction="left" delay={150}>
                  <div className="about-feature">
                    <div className="about-check">✓</div>
                    <div>
                      <h4>Multi-Disciplinary Team</h4>
                      <p>
                        Photographers, videographers, designers, writers, and social
                        media strategists working together seamlessly.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
                <ScrollReveal direction="left" delay={300}>
                  <div className="about-feature">
                    <div className="about-check">✓</div>
                    <div>
                      <h4>Campus-Wide Impact</h4>
                      <p>
                        From Freshers&apos; welcome to Convocation, Pahasara is there to
                        capture every milestone moment.
                      </p>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="cta-section" id="contact">
        <div className="container">
          <ScrollReveal direction="up">
            <div className="cta-box">
              <div className="cta-lines">
                <span /><span /><span /><span /><span />
              </div>
              <div className="section-label" style={{ justifyContent: "center" }}>
                Join The Team
              </div>
              <h2 className="section-title">
                Ready to <span className="gold">Create</span> With Us?
              </h2>
              <p className="section-desc">
                Whether you&apos;re a photographer, videographer, designer, writer,
                or just passionate about media — there&apos;s a place for you at
                Pahasara.
              </p>
              <a
                href="https://www.facebook.com/PahasaraUCSC/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary"
              >
                Get In Touch →
              </a>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* ===== FOOTER ===== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-brand">
              <Image
                src="/logo-icon.png"
                alt="Pahasara"
                width={48}
                height={48}
                style={{ marginBottom: "12px", borderRadius: "8px" }}
              />
              <p>
                The official media unit of the University of Colombo School of
                Computing. Capturing stories, crafting visuals, empowering voices.
              </p>
            </div>
            <div className="footer-col">
              <h4>Navigate</h4>
              <a href="#hero">Home</a>
              <a href="#team">Team</a>
              <a href="#events">Events</a>
              <a href="#about">About</a>
            </div>
            <div className="footer-col">
              <h4>Services</h4>
              <a href="#services">Photography</a>
              <a href="#services">Videography</a>
              <a href="#services">Graphic Design</a>
              <a href="#services">Content</a>
            </div>
            <div className="footer-col">
              <h4>Connect</h4>
              <a
                href="https://www.facebook.com/PahasaraUCSC/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Facebook
              </a>
              <a href="#">Instagram</a>
              <a href="#">YouTube</a>
              <a href="#">LinkedIn</a>
            </div>
          </div>
          <div className="footer-bottom">
            <span>© 2026 Pahasara Media Unit — UCSC. All rights reserved.</span>
            <div className="footer-socials">
              <a
                href="https://www.facebook.com/PahasaraUCSC/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
              >
                f
              </a>
              <a href="#" aria-label="Instagram">in</a>
              <a href="#" aria-label="YouTube">▶</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
