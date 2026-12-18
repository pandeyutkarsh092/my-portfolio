
import { useEffect, useState } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGithub,
  FaLinkedin,
  FaInstagram,
  FaEnvelope,
  FaWhatsapp,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaBars,
  FaXmark,
  FaCode,
  FaLaptopCode,
  FaDatabase,
  FaRocket,
  FaLocationDot,
  FaGraduationCap,
  FaDownload,
} from "react-icons/fa6";
import { SiExpress, SiMongodb, SiGit } from "react-icons/si";

import { siteConfig as config } from "./config";
import Projects from "./components/Projects";
import "./index.css";

const skills = [
  { name: "HTML5", icon: FaHtml5, category: "Frontend" },
  { name: "CSS3", icon: FaCss3Alt, category: "Frontend" },
  { name: "JavaScript", icon: FaJs, category: "Frontend" },
  { name: "React.js", icon: FaReact, category: "Frontend" },
  { name: "Node.js", icon: FaNodeJs, category: "Backend" },
  { name: "Express.js", icon: SiExpress, category: "Backend" },
  { name: "MongoDB", icon: SiMongodb, category: "Database" },
  { name: "Git", icon: SiGit, category: "Tools" },
  { name: "GitHub", icon: FaGithub, category: "Tools" },
];

const navigation = [
  ["Home", "home"],
  ["About", "about"],
  ["Skills", "skills"],
  ["Projects", "projects"],
  ["Education", "education"],
  ["Contact", "contact"],
];

function getWhatsAppLink(message = "Hi Utkarsh, I would like to discuss a project.") {
  const number = (config.whatsappNumber || "").replace(/\D/g, "");

  if (!number) return "";

  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

function SectionHeading({ eyebrow, title, accent, description }) {
  return (
    <div className="section-heading reveal">
      <span className="eyebrow">{eyebrow}</span>
      <h2>
        {title} <em>{accent}</em>
      </h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const whatsappReady = Boolean(
    (config.whatsappNumber || "").replace(/\D/g, "")
  );

  const resumeUrl = config.resumeUrl || `${import.meta.env.BASE_URL}resume.pdf`;

  useEffect(() => {
    const sections = navigation
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible) setActiveSection(visible.target.id);
      },
      {
        rootMargin: "-25% 0px -60% 0px",
        threshold: [0, 0.15, 0.4, 0.7],
      }
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const elements = document.querySelectorAll(".reveal");

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            currentObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    elements.forEach((element) => observer.observe(element));

    return () => observer.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const githubUrl =
    config.github || "https://github.com/pandeyutkarsh092";

  const linkedinUrl =
    config.linkedin ||
    "https://www.linkedin.com/in/utkarsh-pandey-46a403330/";

  const instagramUrl = config.instagram || "#contact";
  const email = config.email || "";

  return (
    <>
      {/* NAVIGATION */}

      <header className="site-header">
        <nav className="navbar container" aria-label="Main navigation">
          <a href="#home" className="brand" onClick={closeMenu}>
            {config.brand || "Utkarsh"}<span>.</span>
          </a>

          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FaXmark /> : <FaBars />}
          </button>

          <div
            id="primary-navigation"
            className={`nav-links ${menuOpen ? "nav-open" : ""}`}
          >
            {navigation.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeSection === id ? "active" : ""}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}

            <a href="#contact" className="nav-cta" onClick={closeMenu}>
              Let's talk <FaArrowRight />
            </a>
          </div>
        </nav>
      </header>

      <main>
        {/* HERO */}

        <section className="hero section-shell" id="home">
          <div className="hero-glow" aria-hidden="true" />

          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <span className="eyebrow">
                <i /> FULL-STACK DEVELOPER · LUCKNOW, INDIA
              </span>

              <h1>
                I build full-stack
                <br />
                web applications
                <br />
                <em>that solve problems.</em>
              </h1>

              <p className="hero-description">
                I'm Utkarsh, a Computer Science Engineering student
                and Full Stack Developer. I build responsive web
                applications using React, Node.js, Express.js and
                MongoDB, turning practical ideas into working products.
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="button button-gold">
                  Explore my projects <FaArrowRight />
                </a>

                {config.showResume && (
                  <a
                    href={resumeUrl}
                    download="Utkarsh_Pandey_Resume.pdf"
                    className="button button-outline"
                  >
                    <FaDownload /> Download Resume
                  </a>
                )}
              </div>

              <div className="hero-trust">
                <div>
                  <b>Frontend</b>
                  <span>React · JavaScript</span>
                </div>
                <div>
                  <b>Backend</b>
                  <span>Node · Express</span>
                </div>
                <div>
                  <b>Database</b>
                  <span>MongoDB</span>
                </div>
              </div>
            </div>

            <div className="hero-visual reveal">
              <div className="visual-label">
                <span /> DEVELOPER PROFILE
              </div>

              <div className="hero-code-card">
                <div className="code-card-top">
                  <div className="browser-dots">
                    <i />
                    <i />
                    <i />
                  </div>
                  <span>developer.js</span>
                </div>

                <div className="code-content">
                  <p>
                    <span className="code-purple">const</span> developer = {"{"}
                  </p>
                  <p className="code-indent">
                    name: <span className="code-green">"Utkarsh Pandey"</span>,
                  </p>
                  <p className="code-indent">
                    role: <span className="code-green">"Full Stack Developer"</span>,
                  </p>
                  <p className="code-indent">
                    location: <span className="code-green">"Lucknow, India"</span>,
                  </p>
                  <p className="code-indent">skills: [</p>
                  <p className="code-indent code-indent-more">
                    <span className="code-yellow">"React"</span>,
                    <span className="code-yellow"> "Node.js"</span>,
                  </p>
                  <p className="code-indent code-indent-more">
                    <span className="code-yellow">"Express"</span>,
                    <span className="code-yellow"> "MongoDB"</span>
                  </p>
                  <p className="code-indent">],</p>
                  <p className="code-indent">
                    available: <span className="code-blue">true</span>
                  </p>
                  <p>{"}"}</p>
                  <p className="code-comment">
                    // Always learning. Always building.
                  </p>
                </div>

                <div className="code-card-footer">
                  <span><i /> Open to internship opportunities</span>
                  <span>JavaScript</span>
                </div>
              </div>

              <div className="floating-note">
                <FaCode />
                <span>
                  Full-stack
                  <br />
                  <b>Development</b>
                </span>
              </div>

              <div className="visual-caption">
                Turning ideas into working applications.
              </div>
            </div>
          </div>

          <div className="container hero-bottom">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
          </div>
        </section>

        {/* ABOUT */}

        <section className="section section-soft about-section" id="about">
          <div className="container about-grid">
            <div className="about-photo-wrap reveal">
              <div className="about-photo">
                {config.profileImage && (
                  <img
                    src={config.profileImage}
                    alt={`Portrait of ${config.fullName || "Utkarsh"}`}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                      const fallback = event.currentTarget.nextElementSibling;
                      if (fallback) fallback.style.display = "grid";
                    }}
                  />
                )}

                <div className="photo-fallback">
                  <FaCode />
                  <span>FULL-STACK DEVELOPER</span>
                  <small>Lucknow, India</small>
                </div>

                <div className="photo-name">
                  {config.fullName || "Utkarsh Pandey"}
                </div>
              </div>

              <span className="photo-caption">
                <FaLocationDot /> {config.location || "Lucknow, India"}
              </span>
            </div>

            <div className="about-copy reveal">
              <span className="eyebrow">ABOUT ME</span>

              <h2>
                Turning ideas into
                <br />
                <em>practical applications.</em>
              </h2>

              <p>
                I'm Utkarsh Pandey, a B.Tech Computer Science
                Engineering student in Lucknow, India. I enjoy
                developing useful digital products and exploring
                how software can solve everyday problems.
              </p>

              <p>
                I work with React.js, JavaScript, Node.js,
                Express.js and MongoDB. My projects include
                ClientMirror, a client collaboration platform,
                and CareerTrack, a job and internship application
                tracker.
              </p>

              <p>
                Alongside personal projects, I've also worked on
                websites and online menus for local businesses.
                I'm looking for software development internships
                and opportunities to keep improving through
                practical work.
              </p>

              <div className="about-stats">
                <div>
                  <b>Frontend</b>
                  <span>Responsive interfaces</span>
                </div>
                <div>
                  <b>Backend</b>
                  <span>APIs and server logic</span>
                </div>
                <div>
                  <b>Database</b>
                  <span>MongoDB applications</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS */}

        <section className="section container" id="skills">
          <SectionHeading
            eyebrow="MY TECHNOLOGY STACK"
            title="Tools I use to"
            accent="build."
            description="Technologies I use across frontend, backend, databases and development tools."
          />

          <div className="tech-grid">
            {skills.map(({ name, icon: Icon, category }) => (
              <div className="tech-card reveal" key={name}>
                <Icon aria-hidden="true" />
                <span>{name}</span>
                <small>{category}</small>
              </div>
            ))}
          </div>
        </section>

        {/* DEVELOPMENT APPROACH */}

        <section className="section section-soft">
          <div className="container">
            <SectionHeading
              eyebrow="WHAT I FOCUS ON"
              title="Building beyond"
              accent="the interface."
              description="I focus on the complete development process, from the first screen to the backend logic."
            />

            <div className="trust-grid">
              <article className="trust-card reveal">
                <FaLaptopCode />
                <h3>Frontend development</h3>
                <p>
                  Responsive interfaces using React, JavaScript,
                  HTML and CSS.
                </p>
              </article>

              <article className="trust-card reveal">
                <FaDatabase />
                <h3>Backend development</h3>
                <p>
                  Server-side applications, APIs and database
                  integration using Node.js, Express and MongoDB.
                </p>
              </article>

              <article className="trust-card reveal">
                <FaRocket />
                <h3>Problem-solving projects</h3>
                <p>
                  Developing practical applications such as
                  client collaboration tools and job application
                  trackers.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* PROJECTS */}

        <Projects />

        {/* EDUCATION */}

        <section className="section container" id="education">
          <SectionHeading
            eyebrow="MY EDUCATION"
            title="Learning and"
            accent="growing."
            description="My academic journey in computer science and software development."
          />

          <div className="education-card reveal">
            <div className="education-icon">
              <FaGraduationCap />
            </div>

            <div>
              <span className="eyebrow">2024 – 2028</span>
              <h3>Bachelor of Technology — Computer Science</h3>
              <p>
                Rameshwaram Institute of Technology and Management
              </p>
              <span className="education-location">
                Lucknow, Uttar Pradesh, India
              </span>
              <p className="education-focus">
                Focus: Full Stack Web Development, Programming
                and Data Structures.
              </p>
            </div>
          </div>
        </section>

        {/* CONTACT */}

        <section className="section contact-section" id="contact">
          <div className="container">
            <SectionHeading
              eyebrow="GET IN TOUCH"
              title="Let's build"
              accent="something useful."
              description="Have an internship opportunity, freelance project or collaboration in mind? I'd be happy to hear about it."
            />

            <div className="contact-grid">
              <div className="contact-aside reveal">
                <span className="eyebrow">LET'S CONNECT</span>

                <h3>
                  Have an idea?
                  <br />
                  <em>Let's talk.</em>
                </h3>

                <p>
                  I'm open to software development internships,
                  freelance opportunities and meaningful
                  collaborations.
                </p>

                <div className="contact-links">
                  <a
                    href={getWhatsAppLink() || "#contact"}
                    target={whatsappReady ? "_blank" : undefined}
                    rel="noreferrer"
                  >
                    <FaWhatsapp />
                    <span>
                      <small>WHATSAPP</small>
                      <b>Send a message</b>
                    </span>
                    <FaArrowRight />
                  </a>

                  <a href={email ? `mailto:${email}` : "#contact"}>
                    <FaEnvelope />
                    <span>
                      <small>EMAIL</small>
                      <b>{email || "Email not configured"}</b>
                    </span>
                    <FaArrowRight />
                  </a>

                  <a href={githubUrl} target="_blank" rel="noreferrer">
                    <FaGithub />
                    <span>
                      <small>GITHUB</small>
                      <b>Explore my projects</b>
                    </span>
                    <FaArrowRight />
                  </a>

                  <a href={linkedinUrl} target="_blank" rel="noreferrer">
                    <FaLinkedin />
                    <span>
                      <small>LINKEDIN</small>
                      <b>Connect professionally</b>
                    </span>
                    <FaArrowRight />
                  </a>

                  <a
                    href={instagramUrl}
                    target={instagramUrl.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                  >
                    <FaInstagram />
                    <span>
                      <small>INSTAGRAM</small>
                      <b>Follow my journey</b>
                    </span>
                    <FaArrowRight />
                  </a>
                </div>

                <div className="location-note">
                  <FaLocationDot />
                  Based in Lucknow, India · Open to remote opportunities
                </div>
              </div>

              <div className="contact-form-wrap reveal">
                <h3>Let's start a conversation</h3>
                <p>
                  Choose your preferred way to get in touch.
                </p>

                <a
                  href={getWhatsAppLink(
                    "Hi Utkarsh, I found your developer portfolio and would like to discuss an opportunity."
                  ) || "#contact"}
                  target={whatsappReady ? "_blank" : undefined}
                  rel="noreferrer"
                  className="button button-gold submit-button"
                >
                  Message me on WhatsApp <FaWhatsapp />
                </a>

                {email && (
                  <a
                    href={`mailto:${email}`}
                    className="button button-outline submit-button"
                  >
                    Send an email <FaEnvelope />
                  </a>
                )}

                {config.showResume && (
                  <a
                    href={resumeUrl}
                    download="Utkarsh_Pandey_Resume.pdf"
                    className="button button-outline submit-button"
                  >
                    Download my resume <FaDownload />
                  </a>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}

      <footer className="footer">
        <div className="container footer-top">
          <div>
            <a href="#home" className="brand">
              {config.brand || "Utkarsh"}<span>.</span>
            </a>

            <p>
              Building practical web experiences with modern
              frontend and backend technologies.
            </p>
          </div>

          <div className="footer-nav">
            {navigation.map(([label, id]) => (
              <a href={`#${id}`} key={id}>
                {label}
              </a>
            ))}
            {config.showResume && (
              <a href={resumeUrl} target="_blank" rel="noreferrer">
                Resume
              </a>
            )}
          </div>

          <div className="footer-socials">
            <a href={githubUrl} aria-label="GitHub" target="_blank" rel="noreferrer">
              <FaGithub />
            </a>

            <a href={linkedinUrl} aria-label="LinkedIn" target="_blank" rel="noreferrer">
              <FaLinkedin />
            </a>

            <a
              href={instagramUrl}
              aria-label="Instagram"
              target={instagramUrl.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
            >
              <FaInstagram />
            </a>
          </div>
        </div>

        <div className="container footer-bottom">
          <span>
            © {new Date().getFullYear()} {config.fullName || "Utkarsh Pandey"}.
            All rights reserved.
          </span>

          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      {/* FLOATING WHATSAPP */}

      <a
        className="floating-whatsapp"
        href={getWhatsAppLink() || "#contact"}
        target={whatsappReady ? "_blank" : undefined}
        rel="noreferrer"
        aria-label="Contact me on WhatsApp"
      >
        <FaWhatsapp />
        <span>Let's chat</span>
      </a>
    </>
  );
}

export default App;
