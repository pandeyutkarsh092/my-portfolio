
import { useState } from "react";
import "./index.css";

const services = [
  {
    number: "01",
    title: "Business Websites",
    description:
      "Professional, responsive websites that introduce your business, explain your services and help customers connect with you.",
    tags: ["React", "Responsive Design", "Contact Forms"],
  },
  {
    number: "02",
    title: "E-commerce Websites",
    description:
      "Online shopping experiences with product listings, shopping carts and a foundation for secure checkout.",
    tags: ["React", "Node.js", "MongoDB"],
  },
  {
    number: "03",
    title: "Custom Web Applications",
    description:
      "Purpose-built web applications with useful features, organised data and intuitive user experiences.",
    tags: ["Node.js", "Express", "MongoDB"],
  },
  {
    number: "04",
    title: "Portfolio Websites",
    description:
      "Modern personal portfolios that help professionals, creators and developers showcase their work online.",
    tags: ["React", "JavaScript", "Modern UI"],
  },
  {
    number: "05",
    title: "Website Redesign",
    description:
      "Refreshing outdated websites with modern layouts, improved usability and responsive experiences that help businesses make a stronger impression.",
    tags: ["UI/UX", "Responsive Design", "React"],
  },
];

const projects = [
  {
    number: "01",
    type: "PERSONAL PROJECT",
    title: "Developer Portfolio",
    description:
      "A responsive portfolio concept designed to present skills, work and contact information professionally.",
    stack: ["React", "CSS", "JavaScript"],
    status: "Portfolio project",
    visual: "portfolio",
  },
  {
    number: "02",
    type: "PRACTICE PROJECT",
    title: "E-commerce Experience",
    description:
      "An online store concept featuring product discovery, product cards and a shopping cart experience.",
    stack: ["React", "Node.js", "MongoDB"],
    status: "Practice project",
    visual: "shop",
  },
  {
    number: "03",
    type: "PRACTICE PROJECT",
    title: "Restaurant Website",
    description:
      "A modern restaurant website concept focused on menus, business information and customer enquiries.",
    stack: ["React", "CSS", "JavaScript"],
    status: "Practice project",
    visual: "restaurant",
  },
];

const aboutSkills = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Creating responsive, accessible and user-friendly interfaces using React, JavaScript, HTML and CSS.",
    technologies: ["React", "JavaScript", "HTML", "CSS"],
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Building server-side functionality and APIs using Node.js and Express.",
    technologies: ["Node.js", "Express", "REST APIs"],
  },
  {
    number: "03",
    title: "Database Management",
    description:
      "Working with MongoDB to organise, store and manage application data.",
    technologies: ["MongoDB", "Database Design"],
  },
];

function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      {/* NAVIGATION */}
      <header className="site-header">
        <nav className="nav container" aria-label="Main navigation">
          <a className="brand" href="#home" onClick={closeMenu}>
            UTKARSH<span>.</span>
          </a>

          <button
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? "CLOSE" : "MENU"}
          </button>

          <div className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            <a href="#home" onClick={closeMenu}>Home</a>
            <a href="#services" onClick={closeMenu}>Services</a>
            <a href="#work" onClick={closeMenu}>Work</a>
            <a href="#about" onClick={closeMenu}>About</a>

            <a
              className="nav-contact"
              href="#contact"
              onClick={closeMenu}
            >
              Let's Talk <span>↗</span>
            </a>
          </div>
        </nav>
      </header>

      <main id="main-content">

        {/* HERO SECTION */}
        <section className="hero section-padding" id="home">
          <div className="container hero-grid">

            <div className="hero-copy">
              <div className="eyebrow">
                <span className="status-dot" />
                AVAILABLE FOR SELECT PROJECTS
              </div>

              <p className="hero-kicker">
                FULL STACK WEB DEVELOPER
              </p>

              <h1>
                Building digital
                <br />
                experiences that
                <br />
                <span>move businesses forward.</span>
              </h1>

              <p className="hero-description">
                I design and develop modern websites and full-stack
                applications that help businesses build credibility,
                connect with customers and grow online. From business
                websites to e-commerce platforms, I turn ideas into
                practical digital experiences.
              </p>

              <div className="hero-actions">
                <a className="button button-primary" href="#work">
                  Explore My Work <span>↗</span>
                </a>

                <a className="button button-secondary" href="#contact">
                  Discuss a Project
                </a>
              </div>

              <div className="hero-meta">
                <span>BASED IN INDIA</span>
                <span className="meta-divider" />
                <span>WORKING WORLDWIDE</span>
              </div>
            </div>

            {/* DECORATIVE HERO PREVIEW */}
            <div
              className="hero-visual"
              aria-label="Decorative preview of a web application"
            >
              <div className="visual-topbar">
                <div className="window-dots">
                  <i />
                  <i />
                  <i />
                </div>

                <span>YOUR NEXT DIGITAL PROJECT</span>
                <span className="visual-menu">•••</span>
              </div>

              <div className="visual-content">
                <div className="visual-label">
                  DIGITAL EXPERIENCE / 001
                </div>

                <div className="visual-heading">
                  Ideas into
                  <br />
                  <span>experiences.</span>
                </div>

                <div className="visual-line" />

                <div className="visual-bottom">
                  <div>
                    <span className="visual-small">DESIGN</span>
                    <strong>Purposeful</strong>
                  </div>

                  <div>
                    <span className="visual-small">DEVELOPMENT</span>
                    <strong>Functional</strong>
                  </div>

                  <div className="visual-arrow">↗</div>
                </div>
              </div>

              <div className="floating-note">
                <span className="note-icon">✳</span>

                <div>
                  <strong>Built for people</strong>
                  <small>Designed to work everywhere</small>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* TRUST STRIP */}
        <section className="trust-strip">
          <div className="container trust-inner">
            <span>DESIGN-MINDED DEVELOPMENT</span>
            <span>RESPONSIVE BY DEFAULT</span>
            <span>BUILT AROUND YOUR GOALS</span>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section className="section-padding" id="services">
          <div className="container">

            <div className="section-heading">
              <div>
                <p className="eyebrow">WHAT I CAN BUILD</p>
                <h2>
                  Solutions for your <span>next step.</span>
                </h2>
              </div>

              <p className="section-intro">
                From your first business website to a custom digital
                product, I focus on creating useful experiences for
                real people.
              </p>
            </div>

            <div className="service-grid">
              {services.map((service) => (
                <article
                  className="service-card"
                  key={service.number}
                >
                  <div className="card-number">
                    {service.number}
                  </div>

                  <h3>{service.title}</h3>

                  <p>{service.description}</p>

                  <div className="tag-list">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>

                  <a className="text-link" href="#contact">
                    Discuss this service <span>↗</span>
                  </a>
                </article>
              ))}
            </div>

          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section-padding work-section" id="work">
          <div className="container">

            <div className="section-heading">
              <div>
                <p className="eyebrow">SELECTED WORK</p>
                <h2>
                  Ideas made <span>visible.</span>
                </h2>
              </div>

              <p className="section-intro">
                A selection of personal and practice projects that
                demonstrate my approach to design and development.
              </p>
            </div>

            <div className="project-grid">
              {projects.map((project) => (
                <article
                  className="project-card"
                  key={project.number}
                >
                  <div className={`project-visual ${project.visual}`}>
                    <div className="project-window">

                      <div className="project-window-bar">
                        <i />
                        <i />
                        <i />
                      </div>

                      <div className="project-window-content">
                        <span>{project.type}</span>

                        <strong>{project.title}</strong>

                        <div className="project-placeholder-lines">
                          <i />
                          <i />
                          <i />
                        </div>

                        <div className="project-placeholder-block" />
                      </div>

                    </div>
                  </div>

                  <div className="project-info">
                    <div className="project-topline">
                      <span>{project.number} / 03</span>
                      <span>{project.status}</span>
                    </div>

                    <h3>{project.title}</h3>

                    <p>{project.description}</p>

                    <div className="tag-list">
                      {project.stack.map((item) => (
                        <span key={item}>{item}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>

            <p className="project-note">
              Project previews are design placeholders for now.
              We'll replace them with real screenshots and working
              demo links as each project is completed.
            </p>

          </div>
        </section>

        {/* PROFESSIONAL ABOUT SECTION */}
        <section className="section-padding about-section" id="about">
          <div className="container">

            <div className="about-heading">
              <div>
                <p className="eyebrow">GET TO KNOW ME</p>

                <h2>
                  Building with purpose.
                  <br />
                  <span>Developing with passion.</span>
                </h2>
              </div>

              <div className="about-heading-number">
                ABOUT / 001
              </div>
            </div>

            <div className="about-grid">

              {/* LEFT SIDE */}
              <div className="about-main">
                <p className="about-intro">
                  I'm a Full Stack Web Developer based in India,
                  focused on creating modern, responsive and
                  user-friendly digital experiences.
                </p>

                <p>
                  I work with React, JavaScript, HTML and CSS to
                  build engaging frontend experiences. On the
                  backend, I use Node.js, Express and MongoDB
                  to develop application functionality and
                  manage data.
                </p>

                <p>
                  I enjoy taking an idea, understanding the
                  problem behind it and turning it into a
                  practical web solution. I believe good
                  development is about more than writing code:
                  it's about making technology useful for people.
                </p>

                <p>
                  I'm continuously learning, improving my skills
                  and working on projects that help me become a
                  better developer.
                </p>

                <a className="button button-primary about-button" href="#contact">
                  Let's Work Together <span>↗</span>
                </a>
              </div>

              {/* RIGHT SIDE - SKILL CARDS */}
              <div className="about-skills">
                {aboutSkills.map((skill) => (
                  <article
                    className="about-skill-card"
                    key={skill.number}
                  >
                    <div className="about-skill-top">
                      <span>{skill.number}</span>
                      <span className="about-skill-icon">↗</span>
                    </div>

                    <h3>{skill.title}</h3>

                    <p>{skill.description}</p>

                    <div className="tag-list">
                      {skill.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </div>

            </div>

            {/* DEVELOPMENT APPROACH */}
            <div className="about-bottom">
              <div>
                <span className="eyebrow">MY APPROACH</span>
                <h3>Simple process. Thoughtful results.</h3>
              </div>

              <div className="approach-items">
                <div>
                  <span>01</span>
                  <strong>Understand</strong>
                  <p>Learn about the idea and its goals.</p>
                </div>

                <div>
                  <span>02</span>
                  <strong>Build</strong>
                  <p>Turn the requirements into a working solution.</p>
                </div>

                <div>
                  <span>03</span>
                  <strong>Improve</strong>
                  <p>Refine the experience through testing and feedback.</p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="contact-section section-padding" id="contact">
          <div className="container contact-inner">

            <p className="eyebrow">HAVE A PROJECT IN MIND?</p>

            <h2>
              Let's build something <span>meaningful.</span>
            </h2>

            <p>
              Tell me what you're planning. Let's discuss your goals
              and explore how I can help bring your idea to life.
            </p>

            <a
              className="button button-primary"
              href="mailto:pandeyutkarsh092@gmail.com?subject=Website%20Project%20Enquiry"
            >
              Start a Conversation <span>↗</span>
            </a>

            <div className="contact-location">
              INDIA <span>·</span> AVAILABLE WORLDWIDE
            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="site-footer">
        <div className="container footer-inner">

          <a className="brand" href="#home">
            UTKARSH<span>.</span>
          </a>

          <p>
            Thoughtful design. Useful technology. Better experiences.
          </p>

          <div className="footer-links">
            <a
              href="https://github.com/pandeyutkarsh092"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/utkarsh-pandey-46a403330/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="/resume.pdf" target="_blank" rel="noreferrer">
              Resume ↗
            </a>
          </div>

          <span className="copyright">
            © {new Date().getFullYear()} Utkarsh Pandey
          </span>

        </div>
      </footer>
    </>
  );
}

export default App;
