
import { useEffect, useState } from "react";
import "./Projects.css";

const projects = [
  {
    id: "clientmirror",
    name: "ClientMirror",
    category: "Full-stack project · SaaS",
    description:
      "A freelancer–client collaboration platform that brings projects, milestones, deliverables and client feedback into one organized workspace.",
    tags: ["React", "Node.js", "Express.js", "MongoDB", "JWT", "Framer Motion"],
    github: "https://github.com/pandeyutkarsh092/clientmirror_project",
    featured: true,
    status: "MVP in development",
    overview:
      "ClientMirror is designed to make collaboration between freelancers and clients more organized. It includes private client portals, project milestones, deliverable reviews and invitation-based access.",
    features: [
      "Client invitation and authentication flow",
      "Private client project dashboard",
      "Project milestones and deliverables",
      "Approve or request changes to deliverables",
      "Activity feed and project updates",
      "Access revocation and protected file delivery",
    ],
    preview: "client",
  },
  {
    id: "careertrack",
    name: "CareerTrack — Job & Internship Tracker",
    category: "Web application · Career productivity",
    description:
      "A job application dashboard that helps you organize opportunities, track application statuses and keep your career search structured.",
    tags: ["React", "JavaScript", "Vite", "CSS", "LocalStorage", "Express", "MongoDB"],
    github: "https://github.com/pandeyutkarsh092/Job-and-internship-tracker",
    featured: false,
    status: "Project available on GitHub",
    overview:
      "CareerTrack is a job and internship application tracker. Its current frontend supports managing application records and tracking their status. A backend starter is also present in the repository.",
    features: [
      "Add, edit and delete applications",
      "Search and filter application records",
      "Track application statuses",
      "View application statistics",
      "Save frontend data using LocalStorage",
      "Backend starter with Express and MongoDB",
    ],
    preview: "career",
  },
];

function ClientPreview() {
  return (
    <div className="pj-preview pj-client-preview">
      <div className="pj-browser-bar">
        <div className="pj-window-dots">
          <i />
          <i />
          <i />
        </div>
        <span className="pj-browser-address">clientmirror.app</span>
      </div>

      <div className="pj-client-screen">
        <div className="pj-client-nav">
          <div className="pj-brand">
            <span className="pj-brand-icon">C</span>
            ClientMirror
          </div>
          <div className="pj-client-nav-links">
            <span>Dashboard</span>
            <span>Projects</span>
            <span>Clients</span>
          </div>
          <div className="pj-avatar">U</div>
        </div>

        <div className="pj-client-content">
          <div className="pj-client-copy">
            <span className="pj-preview-label">FREELANCER WORKSPACE</span>
            <h3>Manage projects.</h3>
            <p>Collaborate. Track. Deliver.</p>
            <div className="pj-preview-button">View workspace ↗</div>
          </div>

          <div className="pj-project-widget">
            <div className="pj-widget-heading">
              <span>Recent projects</span>
              <span>•••</span>
            </div>
            <div className="pj-widget-row">
              <span className="pj-file-icon">▰</span>
              <div>
                <strong>Website redesign</strong>
                <small>Milestone tracking</small>
              </div>
              <span className="pj-mini-status">Active</span>
            </div>
            <div className="pj-widget-row">
              <span className="pj-file-icon">▰</span>
              <div>
                <strong>Client portal</strong>
                <small>Deliverable review</small>
              </div>
              <span className="pj-mini-status pj-status-review">Review</span>
            </div>
            <div className="pj-progress">
              <div />
            </div>
            <small className="pj-progress-label">Project progress preview</small>
          </div>
        </div>
      </div>
    </div>
  );
}

function CareerPreview() {
  return (
    <div className="pj-preview pj-career-preview">
      <div className="pj-career-sidebar">
        <div className="pj-career-logo">C<span>.</span></div>
        <div className="pj-side-active">▦ Dashboard</div>
        <div>▤ Applications</div>
        <div>▥ Statistics</div>
        <div>⚙ Settings</div>
      </div>

      <div className="pj-career-main">
        <div className="pj-career-top">
          <strong>Dashboard</strong>
          <span>Welcome back</span>
        </div>

        <div className="pj-stat-grid">
          <div className="pj-stat">
            <small>Total</small>
            <strong>—</strong>
          </div>
          <div className="pj-stat">
            <small>Applied</small>
            <strong>—</strong>
          </div>
          <div className="pj-stat">
            <small>Interviews</small>
            <strong>—</strong>
          </div>
        </div>

        <div className="pj-applications">
          <div className="pj-applications-heading">
            <strong>Recent applications</strong>
            <span>Preview</span>
          </div>
          <div className="pj-application-row">
            <span className="pj-company-icon">G</span>
            <div>
              <strong>Software Developer</strong>
              <small>Company application</small>
            </div>
            <span className="pj-application-status">Applied</span>
          </div>
          <div className="pj-application-row">
            <span className="pj-company-icon pj-company-orange">M</span>
            <div>
              <strong>Web Developer Intern</strong>
              <small>Internship application</small>
            </div>
            <span className="pj-application-status pj-interview-status">Interview</span>
          </div>
        </div>
        <small className="pj-preview-disclaimer">Illustrative dashboard preview</small>
      </div>
    </div>
  );
}

function ProjectPreview({ type }) {
  return type === "client" ? <ClientPreview /> : <CareerPreview />;
}

function CaseStudy({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="pj-modal-overlay" onMouseDown={onClose}>
      <div
        className="pj-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="pj-modal-title"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <button className="pj-modal-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <span className="pj-eyebrow">PROJECT CASE STUDY</span>
        <h2 id="pj-modal-title">{project.name}</h2>
        <p className="pj-modal-description">{project.overview}</p>

        <h3>Key features</h3>
        <ul className="pj-feature-list">
          {project.features.map((feature) => (
            <li key={feature}>
              <span>✓</span> {feature}
            </li>
          ))}
        </ul>

        <h3>Technology used</h3>
        <div className="pj-tags">
          {project.tags.map((tag) => (
            <span className="pj-tag" key={tag}>{tag}</span>
          ))}
        </div>

        <a
          href={project.github}
          target="_blank"
          rel="noreferrer"
          className="pj-button pj-button-primary pj-modal-github"
        >
          View source code ↗
        </a>
      </div>
    </div>
  );
}

function ProjectCard({ project, onOpen }) {
  return (
    <article className={`pj-card ${project.featured ? "pj-card-featured" : ""}`}>
      {project.featured && (
        <span className="pj-featured-label">✦ FEATURED PROJECT</span>
      )}

      <div className="pj-card-preview">
        <ProjectPreview type={project.preview} />
      </div>

      <div className="pj-card-content">
        <span className="pj-category">{project.category}</span>
        <h3>{project.name}</h3>
        <p className="pj-description">{project.description}</p>

        <div className="pj-tags">
          {project.tags.map((tag) => (
            <span className="pj-tag" key={tag}>{tag}</span>
          ))}
        </div>

        <div className="pj-card-actions">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="pj-button pj-button-primary"
          >
            <span className="pj-github-icon">◉</span>
            View GitHub ↗
          </a>

          <button
            className="pj-button pj-button-outline"
            onClick={() => onOpen(project)}
          >
            Case study
          </button>
        </div>

        <p className="pj-project-status">{project.status}</p>
      </div>
    </article>
  );
}

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <section className="pj-section" id="projects">
      <div className="pj-container">
        <header className="pj-heading">
          <span className="pj-eyebrow">SELECTED WORK</span>
          <h2>
            Projects I've <span>built.</span>
          </h2>
          <p>
            Real development projects from my GitHub, including a full-stack
            client collaboration platform and a job application tracker.
          </p>
          <div className="pj-heading-line" />
        </header>

        <div className="pj-project-list">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              onOpen={setSelectedProject}
            />
          ))}
        </div>

        <div className="pj-bottom-cta">
          <div className="pj-cta-icon">↗</div>
          <div>
            <h3>Have an idea for a website or web application?</h3>
            <p>Let's turn your idea into something useful.</p>
          </div>
          <a href="#contact" className="pj-button pj-button-primary">
            Let's discuss your project →
          </a>
        </div>
      </div>

      {selectedProject && (
        <CaseStudy
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
