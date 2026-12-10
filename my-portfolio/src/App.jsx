import { useEffect, useState } from "react";
import {
  FaHtml5,
  FaCss3Alt,
  FaJs,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaWhatsapp,
  FaInstagram,
  FaLinkedin,
  FaEnvelope,
  FaPhone,
  FaLocationDot,
  FaArrowRight,
  FaArrowUpRightFromSquare,
  FaBars,
  FaXmark,
  FaCheck,
  FaStar,
  FaCode,
  FaLaptop,
  FaMobileScreen,
  FaRocket,
  FaRegMessage,
  FaChevronDown,
} from "react-icons/fa6";
import { SiExpress, SiMongodb } from "react-icons/si";
import { siteConfig as config } from "./config";
import Projects from "./components/Projects";
import DemoIdeas from "./components/DemoIdeas";
import "./index.css";

const techIcons = {
  html: FaHtml5,
  css: FaCss3Alt,
  javascript: FaJs,
  react: FaReact,
  node: FaNodeJs,
  express: SiExpress,
  mongodb: SiMongodb,
  git: FaGitAlt,
  github: FaGithub,
};

const currentYear = new Date().getFullYear();

const navItems = [
  ["Home", "home"],
  ["Services", "services"],
  ["Work", "work"],
  ["Ideas", "ideas"],
  ["About", "about"],
  ["Pricing", "pricing"],
  ["FAQ", "faq"],
  ["Contact", "contact"],
];

function whatsappLink(message = "Hi Utkarsh, I would like to discuss a website for my business.") {
  const number = config.whatsappNumber.replace(/\D/g, "");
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

function RestaurantMockup() {
  return (
    <div className="device browser restaurant-browser" aria-label="Preview of a pure vegetarian restaurant website concept">
      <div className="browser-bar">
        <div className="browser-dots"><i /><i /><i /></div>
        <span>thepureplate.demo</span>
        <span className="browser-menu">•••</span>
      </div>
      <div className="restaurant-preview">
        <div className="restaurant-nav">
          <span className="restaurant-logo">THE <b>PURE</b> PLATE</span>
          <span>MENU&nbsp;&nbsp; ABOUT&nbsp;&nbsp; CONTACT</span>
        </div>
        <div className="restaurant-hero">
          <span className="restaurant-kicker">100% PURE VEGETARIAN</span>
          <h3>Good food.<br /><i>Good mood.</i></h3>
          <p>Fresh flavours, thoughtfully prepared.</p>
          <span className="restaurant-cta">EXPLORE OUR MENU ↗</span>
        </div>
        <div className="restaurant-bottom">
          <div><small>OUR PROMISE</small><b>Fresh ingredients</b></div>
          <div><small>FIND US</small><b>Lucknow, India</b></div>
          <div><small>ORDER</small><b>WhatsApp</b></div>
        </div>
      </div>
    </div>
  );
}

function Testimonials() {
  if (!config.testimonials.length) {
    return (
      <div className="first-story-card reveal">
        <div className="story-icon"><FaStar /></div>
        <div>
          <span className="eyebrow">YOUR BUSINESS COULD BE FIRST</span>
          <h3>Be my first <em>success story.</em></h3>
          <p>
            Free demo website before you pay. We’ll agree on the demo scope first.
            If you approve the direction and decide to proceed, we can confirm
            the final project scope and quote together.
          </p>
        </div>
        <a className="button button-gold" href={whatsappLink("Hi Utkarsh, I am interested in discussing a demo website for my business.") || "#contact"}>
          Discuss a free demo <FaWhatsapp />
        </a>
      </div>
    );
  }

  return (
    <div className="testimonial-grid">
      {config.testimonials.map((item) => (
        <article className="testimonial-card reveal" key={`${item.name}-${item.business}`}>
          <div className="stars" aria-label={`${item.rating} out of 5 stars`}>
            {Array.from({ length: Math.min(5, Math.max(0, item.rating || 0)) }).map((_, i) => <FaStar key={i} />)}
          </div>
          <p>“{item.quote}”</p>
          <div className="testimonial-person">
            <b>{item.name}</b>
            <span>{item.business}</span>
          </div>
        </article>
      ))}
    </div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [comparison, setComparison] = useState(50);
  const [form, setForm] = useState({ name: "", phone: "", businessType: "", message: "" });

  useEffect(() => {
    const sections = navItems
      .map(([, id]) => document.getElementById(id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActiveSection(visible.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.4, 0.7] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
    return () => revealObserver.disconnect();
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const handleFormSubmit = (event) => {
    event.preventDefault();

    const message = [
      "Hello Utkarsh, I would like to discuss a website project.",
      `Name: ${form.name}`,
      `Phone: ${form.phone}`,
      `Business type: ${form.businessType}`,
      `Project details: ${form.message}`,
    ].join("\n");

    const link = whatsappLink(message);
    if (!link) {
      window.alert("Please add your WhatsApp number in src/config.js before using the contact form.");
      return;
    }
    window.open(link, "_blank", "noopener,noreferrer");
  };

  const updateForm = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const phoneReady = config.phone && !config.phone.includes("[");
  const emailReady = config.email && !config.email.includes("[");
  const whatsappReady = Boolean(config.whatsappNumber.replace(/\D/g, ""));

  return (
    <>
      <header className="site-header">
        <nav className="navbar container" aria-label="Main navigation">
          <a href="#home" className="brand" onClick={closeMenu}>{config.brand}<span>.</span></a>

          <button
            className="menu-toggle"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <FaXmark /> : <FaBars />}
          </button>

          <div id="primary-navigation" className={`nav-links ${menuOpen ? "nav-open" : ""}`}>
            {navItems.map(([label, id]) => (
              <a
                key={id}
                href={`#${id}`}
                className={activeSection === id ? "active" : ""}
                onClick={closeMenu}
              >
                {label}
              </a>
            ))}
            <a className="nav-cta" href="#contact" onClick={closeMenu}>Let’s talk <FaArrowUpRightFromSquare /></a>
          </div>
        </nav>
      </header>

      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-glow" aria-hidden="true" />
          <div className="container hero-grid">
            <div className="hero-copy reveal">
              <span className="eyebrow"><i /> INDEPENDENT WEB DEVELOPER · LUCKNOW, INDIA</span>
              <h1>
                Websites that help<br />
                businesses <em>grow.</em>
              </h1>
              <p className="hero-description">
                Hi, I’m Utkarsh. I build thoughtful, mobile-friendly websites
                that help local businesses present themselves professionally
                and make it easier for customers to get in touch.
              </p>
              <div className="hero-buttons">
                <a href="#work" className="button button-gold">Explore my work <FaArrowRight /></a>
                <a
                  href={whatsappLink() || "#contact"}
                  target={whatsappReady ? "_blank" : undefined}
                  rel="noreferrer"
                  className="button button-outline"
                >
                  <FaWhatsapp /> WhatsApp me
                </a>
              </div>
              <div className="hero-trust">
                <div><b>Demo-first</b><span>See the direction</span></div>
                <div><b>Mobile-first</b><span>Designed for every screen</span></div>
                <div><b>7-day target</b><span>For suitable projects</span></div>
              </div>
            </div>

            <div className="hero-visual reveal">
              <div className="visual-label"><span /> FEATURED DEMO PREVIEW</div>
              <RestaurantMockup />
              <div className="floating-note"><FaMobileScreen /><span>Responsive<br /><b>by design</b></span></div>
              <div className="visual-caption">A restaurant website concept · UI preview</div>
            </div>
          </div>
          <div className="container hero-bottom"><span>SCROLL TO EXPLORE</span><span className="scroll-line" /></div>
        </section>

        <section className="guarantee-strip">
          <div className="container guarantee-inner">
            <FaCheck />
            <p><b>Demo first.</b> Pay only when you approve.</p>
            <a href="#contact">Let’s discuss <FaArrowRight /></a>
          </div>
        </section>

        <section className="section container" id="services">
          <SectionHeading
            eyebrow="WHAT I CAN BUILD"
            title="Digital solutions for"
            accent="your business."
            description="Practical website services designed to make your business easier to discover, understand and contact."
          />
          <div className="service-grid">
            {config.services.map((service) => (
              <article className="service-card reveal" key={service.number}>
                <span className="service-number">{service.number}</span>
                <div className="service-icon"><FaCode /></div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" aria-label={`Discuss ${service.title}`}><FaArrowUpRightFromSquare /></a>
              </article>
            ))}
          </div>
        </section>

        <Projects />
        <DemoIdeas />

        <section className="section container case-study" id="case-study">
          <SectionHeading
            eyebrow="FEATURED CASE STUDY · DEMO PROJECT"
            title="A better first impression for"
            accent="a local restaurant."
            description="The Pure Plate is a demonstration concept, not a paid client project. It shows how a restaurant could present its menu and contact options online."
          />
          <div className="case-layout">
            <div className="case-visual reveal"><RestaurantMockup /></div>
            <div className="case-details reveal">
              <div className="case-detail">
                <span>01 / THE PROBLEM</span>
                <h3>Important details can be hard to find.</h3>
                <p>A restaurant relying only on social posts or scattered messages may not have one clear place for customers to view its menu, location and contact options.</p>
              </div>
              <div className="case-detail">
                <span>02 / WHAT I BUILT</span>
                <h3>A simple restaurant website concept.</h3>
                <p>A dark, mobile-friendly homepage concept that brings the restaurant’s key information together in one place.</p>
              </div>
              <div className="case-detail">
                <span>03 / FEATURES</span>
                <ul className="check-list">
                  <li><FaCheck /> Online menu presentation</li>
                  <li><FaCheck /> WhatsApp ordering enquiry concept</li>
                  <li><FaCheck /> Google Maps location section</li>
                  <li><FaCheck /> Responsive mobile layout</li>
                </ul>
              </div>
              <div className="case-detail">
                <span>04 / RESULT</span>
                <h3>A clear, shareable online presence.</h3>
                <p>The demo demonstrates how customers could find essential restaurant information without searching across multiple platforms. No client conversion or sales results are being claimed.</p>
              </div>
            </div>
          </div>
        </section>

        <section className="section comparison-section">
          <div className="container">
            <SectionHeading
              eyebrow="THE WEBSITE DIFFERENCE"
              title="From hard to find"
              accent="to easy to explore."
              description="A visual illustration of how a business information page could look before and after a dedicated website."
            />
            <div className="comparison-card reveal">
              <div className="comparison-labels"><span>WITHOUT A WEBSITE</span><span>WITH A WEBSITE</span></div>
              <div className="comparison-stage">
                <div className="comparison-before">
                  <div className="paper-stack"><span>Business details</span><i /><i /><i /><small>Scattered information</small></div>
                  <p>Customers search through posts and messages.</p>
                </div>
                <div className="comparison-after">
                  <div className="mini-site">
                    <span>YOUR BUSINESS</span>
                    <b>Everything in<br /><em>one place.</em></b>
                    <i>Services · Location · Contact</i>
                    <small>CONTACT US ↗</small>
                  </div>
                  <p>One clear place for key business information.</p>
                </div>
              </div>
              <label className="comparison-control">
                <span>Explore the comparison</span>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={comparison}
                  onChange={(event) => setComparison(Number(event.target.value))}
                  aria-label="Adjust the before and after comparison"
                />
              </label>
              <div className="comparison-meter"><span style={{ width: `${comparison}%` }} /></div>
              <p className="comparison-note">Illustrative comparison — not a measured client result.</p>
            </div>
          </div>
        </section>

        <section className="section section-soft" id="why-me">
          <div className="container">
            <SectionHeading eyebrow="WHY WORK WITH ME" title="A straightforward" accent="process." />
            <div className="trust-grid">
              {[
                [FaRocket, "Fast delivery", "Clear timelines and regular progress updates."],
                [FaMobileScreen, "Mobile-first", "Layouts designed to work across screen sizes."],
                [FaCheck, "Transparent pricing", "Scope and costs discussed before work begins."],
                [FaRegMessage, "Revision rounds", "Included revisions based on your selected package."],
                [FaLaptop, "Post-launch support", "Agreed support after your website goes live."],
                [FaCode, "Direct communication", "Speak directly with the developer building your website."],
              ].map(([Icon, title, description]) => (
                <article className="trust-card reveal" key={title}>
                  <Icon />
                  <h3>{title}</h3>
                  <p>{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section container" id="pricing">
          <SectionHeading
            eyebrow="SIMPLE STARTING PRICES"
            title="Choose a starting"
            accent="point."
            description="These are starting prices, not fixed quotes. Final pricing depends on the agreed scope, content, integrations and features."
          />
          <div className="pricing-grid">
            {config.pricing.map((plan) => (
              <article className={`pricing-card reveal ${plan.popular ? "popular-plan" : ""}`} key={plan.name}>
                {plan.popular && <span className="popular-label">MOST POPULAR</span>}
                <span className="plan-name">{plan.name}</span>
                <h3>Starting from <strong>{plan.price}</strong></h3>
                <p>{plan.description}</p>
                <a className={`button ${plan.popular ? "button-gold" : "button-outline"}`} href="#contact">
                  Discuss this package <FaArrowRight />
                </a>
                <div className="plan-divider" />
                <span className="includes-label">WHAT’S INCLUDED</span>
                <ul className="check-list">
                  {plan.features.map((feature) => <li key={feature}><FaCheck /> {feature}</li>)}
                </ul>
              </article>
            ))}
          </div>
          <p className="pricing-note">Final quote after project discussion. Domain, hosting, paid tools and third-party service charges may be extra.</p>
        </section>

        <section className="section section-soft" id="skills">
          <div className="container">
            <SectionHeading
              eyebrow="TOOLS I WORK WITH"
              title="My technology"
              accent="stack."
              description="The technologies I use to design, build and maintain web experiences."
            />
            <div className="tech-grid">
              {config.skills.map((skill) => {
                const Icon = techIcons[skill.icon];
                return (
                  <div className="tech-card reveal" key={skill.name}>
                    {Icon && <Icon aria-hidden="true" />}
                    <span>{skill.name}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section className="section container" id="testimonials">
          <SectionHeading
            eyebrow="KIND WORDS"
            title="Built on trust,"
            accent="not promises."
            description="Feedback will appear here only when it comes from a real person and I have permission to share it."
          />
          <Testimonials />
        </section>

        <section className="section about-section section-soft" id="about">
          <div className="container about-grid">
            <div className="about-photo-wrap reveal">
              <div className="about-photo">
                <img
                  src={config.profileImage}
                  alt="Portrait of Utkarsh"
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                    event.currentTarget.nextElementSibling.style.display = "grid";
                  }}
                />
                <div className="photo-fallback"><span>YOUR PHOTO</span><small>Add your image at public/images/profile.jpg</small></div>
              </div>
              <span className="photo-caption"><FaLocationDot /> {config.location}</span>
            </div>
            <div className="about-copy reveal">
              <span className="eyebrow">A LITTLE ABOUT ME</span>
              <h2>Thoughtful work.<br /><em>Real conversations.</em></h2>
              <p>
                I’m Utkarsh, a full-stack web developer based in Lucknow, India.
                I enjoy turning ideas into useful, easy-to-navigate web experiences.
              </p>
              <p>
                I work with React, JavaScript, Node.js, Express and MongoDB.
                My approach is simple: understand the business, agree on the scope,
                build carefully and keep communication clear throughout the project.
              </p>
              <p>
                I’m building my portfolio through practical projects and demo
                concepts, with a focus on helping small businesses establish a
                professional online presence.
              </p>
              <div className="about-stats">
                <div><b>100+</b><span>Website ideas</span></div>
                <div><b>3</b><span>Featured projects</span></div>
                <div><b>7 days</b><span>Typical target timeline</span></div>
              </div>
              {config.showResume && (
                <a className="button button-outline resume-button" href={config.resumeUrl} download>
                  Download my CV <FaArrowUpRightFromSquare />
                </a>
              )}
            </div>
          </div>
        </section>

        <section className="section container" id="faq">
          <SectionHeading
            eyebrow="GOOD TO KNOW"
            title="Frequently asked"
            accent="questions."
          />
          <div className="faq-list">
            {config.faqs.map((faq, index) => (
              <details className="faq-item reveal" key={faq.question}>
                <summary>
                  <span><small>0{index + 1}</small>{faq.question}</span>
                  <FaChevronDown />
                </summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="container">
            <SectionHeading
              eyebrow="HAVE A PROJECT IN MIND?"
              title="Let’s build something"
              accent="useful."
              description="Tell me a little about your business and what you need. I’ll get back to you to discuss the next steps."
            />
            <div className="contact-grid">
              <form className="contact-form reveal" onSubmit={handleFormSubmit}>
                <div className="form-row">
                  <label>
                    Your name
                    <input name="name" value={form.name} onChange={updateForm} placeholder="Enter your name" required />
                  </label>
                  <label>
                    Phone number
                    <input name="phone" type="tel" value={form.phone} onChange={updateForm} placeholder="Your contact number" required />
                  </label>
                </div>
                <label>
                  Business type
                  <select name="businessType" value={form.businessType} onChange={updateForm} required>
                    <option value="">Select your business type</option>
                    <option>Restaurant / Cafe</option>
                    <option>Retail / Shop</option>
                    <option>Personal brand</option>
                    <option>Service business</option>
                    <option>Startup</option>
                    <option>Other</option>
                  </select>
                </label>
                <label>
                  Tell me about your project
                  <textarea name="message" value={form.message} onChange={updateForm} placeholder="What would you like your website to do?" rows="5" required />
                </label>
                <button className="button button-gold submit-button" type="submit">
                  Send enquiry on WhatsApp <FaWhatsapp />
                </button>
                <small className="form-note">Your details will be added to a WhatsApp message for you to review and send.</small>
              </form>

              <aside className="contact-aside reveal">
                <span className="eyebrow">OTHER WAYS TO CONNECT</span>
                <h3>Let’s start a<br /><em>conversation.</em></h3>
                <div className="contact-links">
                  <a href={whatsappLink() || "#contact"} target={whatsappReady ? "_blank" : undefined} rel="noreferrer">
                    <FaWhatsapp /><span><small>WHATSAPP</small><b>Message me</b></span><FaArrowUpRightFromSquare />
                  </a>
                  <a href={phoneReady ? `tel:${config.phone}` : "#contact"}>
                    <FaPhone /><span><small>CALL</small><b>{phoneReady ? config.phone : "Contact me"}</b></span><FaArrowUpRightFromSquare />
                  </a>
                  <a href={emailReady ? `mailto:${config.email}` : "#contact"}>
                    <FaEnvelope /><span><small>EMAIL</small><b>{config.email}</b></span><FaArrowUpRightFromSquare />
                  </a>
                  <a href={config.instagram.startsWith("http") ? config.instagram : "#contact"} target="_blank" rel="noreferrer">
                    <FaInstagram /><span><small>INSTAGRAM</small><b>View profile</b></span><FaArrowUpRightFromSquare />
                  </a>
                  <a href={config.github} target="_blank" rel="noreferrer">
                    <FaGithub /><span><small>GITHUB</small><b>Explore my code</b></span><FaArrowUpRightFromSquare />
                  </a>
                </div>
                <div className="location-note"><FaLocationDot /> Based in {config.location} · Available for remote projects</div>
              </aside>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container footer-top">
          <div><a href="#home" className="brand">{config.brand}<span>.</span></a><p>Building thoughtful digital experiences for growing businesses.</p></div>
          <div className="footer-nav">
            {["services", "work", "pricing", "faq", "contact"].map((id) => (
              <a href={`#${id}`} key={id}>{id.charAt(0).toUpperCase() + id.slice(1)}</a>
            ))}
          </div>
          <div className="footer-socials">
            <a href={config.github} aria-label="GitHub" target="_blank" rel="noreferrer"><FaGithub /></a>
            <a href={config.linkedin} aria-label="LinkedIn" target="_blank" rel="noreferrer"><FaLinkedin /></a>
            <a href={config.instagram.startsWith("http") ? config.instagram : "#contact"} aria-label="Instagram" target="_blank" rel="noreferrer"><FaInstagram /></a>
          </div>
        </div>
        <div className="container footer-bottom">
          <span>© {currentYear} {config.name}. All rights reserved.</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>

      <a
        className="floating-whatsapp"
        href={whatsappLink() || "#contact"}
        target={whatsappReady ? "_blank" : undefined}
        rel="noreferrer"
        aria-label="Chat with Utkarsh on WhatsApp"
      >
        <FaWhatsapp />
        <span>Let’s chat</span>
      </a>
    </>
  );
}

export default App;
