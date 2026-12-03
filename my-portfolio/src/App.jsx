
import './index.css';

function App() {
  const skills = [
    'HTML5',
    'CSS3',
    'JavaScript',
    'React.js',
    'Responsive Web Design'
  ];

  const projects = [
    {
      title: 'Personal Portfolio Website',
      description: 'A responsive personal website showcasing my skills and profile.',
      tech: 'React.js | CSS'
    },
    {
      title: 'E-commerce Website',
      description: 'A practice project featuring product listings and a shopping cart.',
      tech: 'HTML | CSS | JavaScript'
    },
    {
      title: 'Restaurant Website',
      description: 'A responsive restaurant website with menu and contact information.',
      tech: 'HTML | CSS | JavaScript'
    }
  ];

  return (
    <>
      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Utkarsh<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <main>
        {/* Hero */}
        <section className="hero" id="home">
          <p className="tag">HELLO, I'M</p>

          <h1>Utkarsh Pandey</h1>

          <h2>Full Stack Developer</h2>

          <p className="hero-description">
            I build modern, responsive and user-friendly
            websites using web technologies.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn">
              Explore My Work
            </a>

            <a
              href="/resume.pdf"
              download="Utkarsh_Pandey_CV.pdf"
              className="btn btn-outline"
            >
              Download CV
            </a>
          </div>
        </section>

        {/* About */}
        <section id="about" className="section">
          <h2>About Me</h2>

          <p>
            I am a Computer Science Engineering student
            interested in web development. I have knowledge
            of HTML, CSS, JavaScript and React.js.

            I enjoy learning new technologies and creating
            useful digital experiences.
          </p>
        </section>

        {/* Skills */}
        <section id="skills" className="section">
          <h2>My Skills</h2>

          <div className="skills">
            {skills.map((skill) => (
              <div className="skill" key={skill}>
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="section">
          <h2>My Projects</h2>

          <div className="project-container">
            {projects.map((project) => (
              <article className="project" key={project.title}>
                <h3>{project.title}</h3>

                <p>{project.description}</p>

                <span>{project.tech}</span>
              </article>
            ))}
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="section">
          <h2>Let's Work Together</h2>

          <p>
            Have a project in mind? Let's discuss it.
          </p>

          <a
            href="mailto:YOUR_EMAIL@gmail.com"
            className="btn contact-btn"
          >
            Contact Me
          </a>

          <div className="social-links">
            <a
              href="https://github.com/pandeyutkarsh092"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>

            <a
              href="https://www.linkedin.com/in/utkarsh-pandey-46a403330"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <p>© 2026 Utkarsh Pandey. All rights reserved.</p>
      </footer>
    </>
  );
}

export default App;
