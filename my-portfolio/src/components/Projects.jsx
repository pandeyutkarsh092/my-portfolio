import { useEffect, useRef, useState } from "react";
import "./Projects.css";

/* ------------------------------------------------------------------
   EDIT THESE
   - liveUrl: paste your deployed demo link (e.g. "swadmahal.vercel.app").
     Clicking "View live demo" opens it in a new tab.
     Leave "" to show a disabled "Demo coming soon" button instead of a broken link.
   - codeUrl: optional GitHub link. Adds a "View code" button when filled.
   - image: a real screenshot of the project, saved in public/images/projects/.
     If the file is missing, the card automatically falls back to the drawn preview.
   - Everything labelled "demo" is honest: these are demo/practice
     projects until real clients are added.
------------------------------------------------------------------- */
const WHATSAPP_LINK =
  "https://wa.me/919839370266?text=Hi%20Utkarsh%2C%20I%20saw%20your%20projects%20and%20want%20a%20website%20for%20my%20business.";

/* Adds https:// if you paste a link without it, so every button really opens. */
const withProtocol = (u) => (/^https?:\/\//i.test(u.trim()) ? u.trim() : `https://${u.trim()}`);

const projects = [
  {
    id: "restaurant",
    featured: true,
    kind: "restaurant",
    image: `${import.meta.env.BASE_URL}images/projects/swad-mahal.jpg`,
    imageAlt: "Swad Mahal restaurant website homepage",
    label: "Demo project · Restaurant",
    title: "Swad Mahal, pure veg restaurant",
    summary:
      "A restaurant website with a browsable menu, a one-tap WhatsApp order button and Google Maps directions, so hungry customers get from search to table in seconds.",
    tags: ["React", "CSS", "WhatsApp ordering", "Google Maps"],
    liveUrl: "",
    codeUrl: "",
    caseStudy: {
      problem:
        "Many local restaurants are only a pin on Google Maps. Customers can't see the menu, check prices or order without calling, and a restaurant with no website loses those people to one that has one.",
      built:
        "A fast, mobile-first site designed around what a hungry customer needs first: the menu, the phone number, and the way to get there.",
      features: [
        "Menu grouped by category, with veg badges and prices",
        "Order on WhatsApp button with a pre-filled message",
        "Google Maps directions and opening hours",
        "Opens in under two seconds on a mobile connection",
      ],
      before: ["No menu online", "Orders only by phone call", "Found only through the Maps listing"],
      after: ["Full menu on any phone", "One-tap WhatsApp order", "Own brand and link to share"],
      note: "This is a demo built to show a restaurant what its website could look like.",
    },
  },
  {
    id: "portfolio",
    kind: "portfolio",
    image: `${import.meta.env.BASE_URL}images/projects/portfolio.jpg`,
    imageAlt: "Utkarsh developer portfolio homepage",
    label: "Practice project · Portfolio",
    title: "Developer portfolio",
    summary:
      "A responsive portfolio that presents skills, work and contact details clearly, with a layout that works the same on a phone and a laptop.",
    tags: ["React", "CSS", "Responsive"],
    liveUrl: "",
    codeUrl: "",
    caseStudy: {
      problem:
        "Personal websites often list skills without showing what the person can do for a client, which makes them easy to forget.",
      built:
        "A single-page portfolio that leads with what I build and who it is for, then backs it up with services, tools, pricing and a direct way to get in touch.",
      features: [
        "Clear hero with two actions: view work and WhatsApp",
        "Services, process, pricing and FAQ in plain language",
        "Mobile-friendly layout with readable contrast",
      ],
      before: ["A list of skills", "No clear next step"],
      after: ["A clear offer", "Contact in one tap"],
      note: "This is a practice project and the site you are looking at.",
    },
  },
  {
    id: "store",
    kind: "store",
    image: `${import.meta.env.BASE_URL}images/projects/store.jpg`,
    imageAlt: "Online store homepage with product grid",
    label: "Practice project · E-commerce",
    title: "Online store experience",
    summary:
      "Product discovery with a filterable catalogue, product cards and a shopping cart, built to show how a small shop could sell online.",
    tags: ["React", "Node.js", "MongoDB"],
    liveUrl: "",
    codeUrl: "",
    caseStudy: {
      problem:
        "Small shops often sell through chat and screenshots, which makes it hard for customers to browse, compare prices and order on their own.",
      built:
        "A store front-end with a product catalogue, a cart and a simple checkout flow, backed by a Node.js and MongoDB API.",
      features: [
        "Product grid with categories and prices",
        "Cart that keeps items while customers browse",
        "Product data stored in MongoDB",
      ],
      before: ["Orders over chat", "Prices sent as screenshots"],
      after: ["Browsable catalogue", "Cart and checkout"],
      note: "This is a practice project and is not a live store.",
    },
  },
];

/* ---------- little CSS-drawn website previews (no images needed) ---------- */
function Mock({ kind }) {
  return (
    <div className={`pj-mock pj-mock--${kind}`} aria-hidden="true">
      <div className="pj-mock__bar">
        <i /><i /><i />
        <span className="pj-mock__url">
          {kind === "restaurant" ? "swadmahal.in" : kind === "store" ? "yourshop.in" : "utkarsh.dev"}
        </span>
      </div>
      <div className="pj-mock__body">
        {kind === "restaurant" && (
          <>
            <div className="pj-m-hero">
              <span className="pj-m-veg" />
              <b className="pj-m-title">Swad Mahal</b>
              <em className="pj-m-sub">Pure vegetarian kitchen</em>
              <span className="pj-m-btn">Order on WhatsApp</span>
            </div>
            <div className="pj-m-list">
              {[70, 55, 62].map((w, i) => (
                <div key={i} className="pj-m-row">
                  <span style={{ width: `${w}%` }} />
                  <span className="pj-m-price" />
                </div>
              ))}
            </div>
          </>
        )}
        {kind === "portfolio" && (
          <div className="pj-m-split">
            <div>
              <b className="pj-m-title">Hi, I'm Utkarsh</b>
              <span className="pj-m-line" />
              <span className="pj-m-line pj-m-line--short" />
              <span className="pj-m-btn">View my work</span>
            </div>
            <div className="pj-m-stack">
              <span /><span /><span />
            </div>
          </div>
        )}
        {kind === "store" && (
          <>
            <div className="pj-m-nav"><span /><span className="pj-m-cart">Cart 2</span></div>
            <div className="pj-m-grid">
              {[0, 1, 2, 3].map((i) => (
                <div key={i} className="pj-m-prod">
                  <span className="pj-m-img" />
                  <span className="pj-m-line pj-m-line--short" />
                </div>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

/* ---------- case study modal ---------- */
function CaseStudy({ project, onClose }) {
  const panelRef = useRef(null);
  const closeRef = useRef(null);
  const { caseStudy: c } = project;

  useEffect(() => {
    const previouslyFocused = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const f = panelRef.current.querySelectorAll(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
      previouslyFocused?.focus?.();
    };
  }, [onClose]);

  return (
    <div className="pj-overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className="pj-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pj-modal-title"
        ref={panelRef}
      >
        <button className="pj-close" onClick={onClose} ref={closeRef} aria-label="Close case study">
          ×
        </button>

        <p className="pj-eyebrow">{project.label}</p>
        <h3 id="pj-modal-title" className="pj-modal__title">{project.title}</h3>

        <div className="pj-modal__cols">
          <section>
            <h4>The problem</h4>
            <p>{c.problem}</p>
          </section>
          <section>
            <h4>What I built</h4>
            <p>{c.built}</p>
          </section>
        </div>

        <h4>Features</h4>
        <ul className="pj-checks">
          {c.features.map((f) => (
            <li key={f}>{f}</li>
          ))}
        </ul>

        <div className="pj-compare">
          <div className="pj-compare__col">
            <h4>Before</h4>
            <ul>{c.before.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
          <div className="pj-compare__col pj-compare__col--after">
            <h4>After</h4>
            <ul>{c.after.map((x) => <li key={x}>{x}</li>)}</ul>
          </div>
        </div>

        <p className="pj-note">{c.note}</p>

        <div className="pj-actions">
          <a className="pj-btn pj-btn--gold" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
            Get a website like this
          </a>
          <button className="pj-btn" onClick={onClose}>Back to projects</button>
        </div>
      </div>
    </div>
  );
}

/* Real screenshot when the file exists, drawn preview otherwise. */
function Visual({ project }) {
  const [failed, setFailed] = useState(false);
  if (!project.image || failed) return <Mock kind={project.kind} />;

  let host = "preview";
  try {
    if (project.liveUrl) host = new URL(withProtocol(project.liveUrl)).host;
  } catch {
    /* keep default label */
  }

  return (
    <div className="pj-mock pj-mock--shot">
      <div className="pj-mock__bar" aria-hidden="true">
        <i /><i /><i />
        <span className="pj-mock__url">{host}</span>
      </div>
      <div className="pj-mock__body pj-mock__body--shot">
        <img
          src={project.image}
          alt={project.imageAlt || project.title}
          loading="lazy"
          onError={() => setFailed(true)}
        />
      </div>
    </div>
  );
}

/* ---------- main section ---------- */
function ProjectCard({ project, onOpen }) {
  return (
    <article className={`pj-card${project.featured ? " pj-card--featured" : ""}`}>
      <Visual project={project} />
      <div className="pj-card__text">
        <p className="pj-eyebrow">{project.label}</p>
        <h3 className="pj-card__title">{project.title}</h3>
        <p className="pj-card__summary">{project.summary}</p>
        <ul className="pj-tags">
          {project.tags.map((t) => <li key={t}>{t}</li>)}
        </ul>
        <div className="pj-actions">
          {project.liveUrl ? (
            <a
              className="pj-btn pj-btn--gold"
              href={withProtocol(project.liveUrl)}
              target="_blank"
              rel="noopener noreferrer"
            >
              View live demo ↗
            </a>
          ) : (
            <button className="pj-btn pj-btn--disabled" disabled>
              Demo coming soon
            </button>
          )}
          {project.codeUrl && (
            <a
              className="pj-btn"
              href={withProtocol(project.codeUrl)}
              target="_blank"
              rel="noopener noreferrer"
            >
              View code
            </a>
          )}
          <button className="pj-btn" onClick={(e) => onOpen(project, e.currentTarget)}>
            Case study
          </button>
        </div>
      </div>
    </article>
  );
}

export default function Projects() {
  const [active, setActive] = useState(null);
  const [featured, ...rest] = projects;

  return (
    <section className="pj" id="work" aria-labelledby="pj-heading">
      <div className="pj-inner">
        <header className="pj-head">
          <p className="pj-eyebrow">Selected work</p>
          <h2 id="pj-heading" className="pj-heading">
            Ideas made <span>visible.</span>
          </h2>
          <p className="pj-lede">
            Demo and practice projects that show how I design and build. Each one has a case study
            explaining the problem, what I made and what a business gets from it.
          </p>
        </header>

        <ProjectCard project={featured} onOpen={(p) => setActive(p)} />

        <div className="pj-grid">
          {rest.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={(proj) => setActive(proj)} />
          ))}
        </div>

        <div className="pj-cta">
          <p>Want a demo made for your business before you pay anything?</p>
          <a className="pj-btn pj-btn--gold" href={WHATSAPP_LINK} target="_blank" rel="noreferrer">
            Ask for a free demo
          </a>
        </div>
      </div>

      {active && <CaseStudy project={active} onClose={() => setActive(null)} />}
    </section>
  );
}
