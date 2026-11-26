import Image from "next/image";
import portraitImg from "@/assets/portrait.jpg";
import ChatPreview from "@/components/ChatPreview";
import CopyButton from "@/components/CopyButton";
import DemosSection from "@/components/DemosSection";
import { MediaProvider } from "@/components/MediaContext";
import MediaModal from "@/components/MediaModal";
import Navbar from "@/components/Navbar";
import { SkillIcon } from "@/components/SkillIcon";
import WorkShowcase from "@/components/WorkShowcase";
import {
  ABOUT,
  CHAT_MESSAGES,
  CONTACT,
  EXPERIENCE,
  HERO,
  NAV_LINKS,
  SKILL_GROUPS,
} from "@/data/portfolio";

export default function Home() {
  return (
    <MediaProvider>
      <Navbar brandName={HERO.name} links={NAV_LINKS} />

      <header className="hero" id="top">
        <div className="wrap">
          <div>
            <div className="me">
              <div className="me-photo">
                <Image
                  src={portraitImg}
                  alt="Portrait of Anandhan V"
                  width={104}
                  height={104}
                  priority
                />
              </div>
              <div className="me-meta">
                <span className="me-role">{HERO.subtitle}</span>
                <p className="open">
                  <i aria-hidden="true" />
                  {HERO.status}
                </p>
              </div>
            </div>

            <h1>{HERO.name}</h1>
            <p className="lead">{HERO.lead}</p>

            <div className="btns">
              <a className="btn main" href={`mailto:${HERO.email}`}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect width="20" height="16" x="2" y="4" rx="2" />
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
                </svg>
                <span>Email me</span>
              </a>
              <a className="btn" href={HERO.phoneHref}>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span>Call {HERO.phoneDisplay}</span>
              </a>
              <a className="btn" href="#work">
                <span>See my work</span>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </a>
            </div>

            <ul className="hero-stack" aria-label="Core technologies">
              {HERO.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <ChatPreview messages={CHAT_MESSAGES} />
        </div>
      </header>

      <main>
        <section id="about">
          <div className="wrap row">
            <div className="section-aside">
              <span className="section-index">01 / Overview</span>
              <h2>About</h2>
            </div>
            <div className="about">
              {ABOUT.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className={index === 0 ? "about-lead" : undefined}
                >
                  {paragraph}
                </p>
              ))}
              <div className="facts">
                {ABOUT.facts.map((fact) => (
                  <div key={fact.key} className="fact-card">
                    <b>{fact.value}</b>
                    <span>{fact.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section id="work">
          <div className="wrap row">
            <div className="section-aside">
              <span className="section-index">02 / Experience</span>
              <h2>Work</h2>
            </div>
            <WorkShowcase experience={EXPERIENCE} />
          </div>
        </section>

        <section id="demos">
          <div className="wrap row">
            <div className="section-aside">
              <span className="section-index">03 / Demos</span>
              <h2>Demos &amp; Workflows</h2>
            </div>
            <DemosSection />
          </div>
        </section>

        <section id="skills">
          <div className="wrap row">
            <div className="section-aside">
              <span className="section-index">04 / Stack</span>
              <h2>Skills</h2>
            </div>
            <div className="sgrid">
              {SKILL_GROUPS.map((group, index) => (
                <div
                  key={group.title}
                  className={`sk${index === SKILL_GROUPS.length - 1 ? " sk-wide" : ""}`}
                >
                  <div className="sk-head">
                    <span className="sk-icon">
                      <SkillIcon kind={group.key} />
                    </span>
                    <h3>{group.title}</h3>
                  </div>
                  <ul className="tags">
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact">
          <div className="wrap row">
            <div className="section-aside">
              <span className="section-index">05 / Connect</span>
              <h2>Contact</h2>
            </div>
            <div className="contact">
              <p className="contact-intro">
                Full stack developer building web apps, APIs and AI agents for
                voice and WhatsApp. Reach out directly by email or phone.
              </p>
              <div className="contact-items">
                <div className="contact-line">
                  <a className="big" href={`mailto:${CONTACT.email}`}>
                    {CONTACT.email}
                  </a>
                  <CopyButton value={CONTACT.email} label="email" />
                </div>
                <div className="contact-line">
                  <a className="big" href={CONTACT.phoneHref}>
                    {CONTACT.phoneDisplay}
                  </a>
                  <CopyButton value={CONTACT.phoneDisplay} label="phone" />
                </div>
              </div>
              <address className="contact-address">
                <svg
                  width="18"
                  height="18"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span>{CONTACT.address}</span>
              </address>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap footer-wrap">
          <span>{CONTACT.footer}</span>
          <a className="footer-top" href="#top">
            Back to top ↑
          </a>
        </div>
      </footer>

      <MediaModal />
    </MediaProvider>
  );
}
