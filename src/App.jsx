
import { useState } from "react";
import content from "./content";
import "./App.css";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
];

function SectionHeading({ number, label, title, description }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number} / {label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Back to home">
        <span className="brand-mark">AS</span>
        <span>Ahana Samaddar</span>
      </a>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? "✕" : "☰"}
      </button>

      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {navItems.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>
            {item.label}
          </a>
        ))}
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
          Let's talk <span>↗</span>
        </a>
      </nav>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <div className="hero-status">
          <span className="status-dot" />
          {content.availability}
        </div>

        <p className="hero-eyebrow">HELLO, I'M {content.name.toUpperCase()}</p>

        <h1>
          Curious mind.
          <br />
          <span>Thoughtful builder.</span>
        </h1>

        <p className="hero-description">{content.intro}</p>

        <div className="hero-actions">
          <a className="button button-primary" href="#projects">
            Explore my work <span>↗</span>
          </a>
          <a className="button button-secondary" href={content.contact.resume} target="_blank" rel="noreferrer">
            View resume <span>↗</span>
          </a>
        </div>

        <div className="hero-details">
          <span>{content.location}</span>
          <span className="detail-divider">/</span>
          <span>University of Washington</span>
        </div>
      </div>

      <div className="hero-side">
        <div className="hero-code-card">
          <div className="code-card-top">
            <span>ABOUT_ME.js</span>
            <span className="code-dots">● ● ●</span>
          </div>
          <div className="code-content">
            <p><span className="code-purple">const</span> developer = {"{"}</p>
            <p className="code-indent">name: <span className="code-green">"Ahana"</span>,</p>
            <p className="code-indent">studying: <span className="code-green">"Informatics"</span>,</p>
            <p className="code-indent">interests: [</p>
            <p className="code-indent code-indent-two">"Software Engineering",</p>
            <p className="code-indent code-indent-two">"Machine Learning",</p>
            <p className="code-indent code-indent-two">"Data Science"</p>
            <p className="code-indent">],</p>
            <p className="code-indent">status: <span className="code-green">"Always learning"</span></p>
            <p>{"}"}</p>
          </div>
          <div className="code-card-bottom">
            <span>● Available to connect</span>
            <span>Seattle, WA</span>
          </div>
        </div>

        <div className="hero-side-note">
          <span>01</span>
          <span>BUILDING WITH PURPOSE</span>
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="section about-section" id="about">
      <SectionHeading
        number="01"
        label="ABOUT"
        title={content.about.heading}
        description="A little context about what I study, what I enjoy, and what drives my work."
      />

      <div className="about-layout">
        <div className="about-copy">
          {content.about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>

        <div className="education-card">
          <span className="card-eyebrow">CURRENTLY STUDYING</span>
          <div className="education-symbol">UW</div>
          <h3>{content.about.education}</h3>
          <p>{content.about.degree}</p>
          <span className="education-location">Seattle, Washington</span>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section experience-section" id="experience">
      <SectionHeading
        number="02"
        label="EXPERIENCE"
        title="Where I've been learning"
        description="Research, technical work, and experiences that have shaped how I approach problems."
      />

      <div className="experience-list">
        {content.experience.map((item, index) => (
          <article className="experience-item" key={`${item.role}-${index}`}>
            <div className="experience-index">0{index + 1}</div>

            <div className="experience-main">
              <div className="experience-header">
                <div>
                  <h3>{item.role}</h3>
                  <p className="experience-organization">{item.organization}</p>
                </div>
                <span className="experience-period">{item.period}</span>
              </div>

              <p className="experience-description">{item.description}</p>

              <div className="tag-list">
                {item.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Projects() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [expandedProject, setExpandedProject] = useState(null);

  const filters = ["All", ...new Set(content.projects.map((project) => project.category))];

  const filteredProjects = content.projects.filter(
    (project) => activeFilter === "All" || project.category === activeFilter
  );

  return (
    <section className="section projects-section" id="projects">
      <SectionHeading
        number="03"
        label="SELECTED WORK"
        title="Projects & research"
        description="A collection of things I've worked on, explored, and learned from."
      />

      <div className="project-toolbar">
        <span className="project-count">
          {String(filteredProjects.length).padStart(2, "0")} PROJECTS
        </span>

        <div className="project-filters">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "filter-button active" : "filter-button"}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="project-grid">
        {filteredProjects.map((project) => {
          const isExpanded = expandedProject === project.number;

          return (
            <article className={`project-card ${isExpanded ? "expanded" : ""}`} key={project.number}>
              <div className="project-card-top">
                <span className="project-number">PROJECT / {project.number}</span>
                <span className="project-arrow">↗</span>
              </div>

              <span className="project-category">{project.category}</span>
              <h3>{project.name}</h3>
              <p className="project-description">{project.description}</p>

              <div className="tag-list project-tags">
                {project.stack.map((item) => (
                  <span className="tag" key={item}>{item}</span>
                ))}
              </div>

              {isExpanded && (
                <div className="project-extra">
                  <p>
                    This project is part of my ongoing exploration of technology,
                    problem-solving, and building useful applications.
                  </p>
                  {project.link && (
                    <a href={project.link} target="_blank" rel="noreferrer">
                      Open project ↗
                    </a>
                  )}
                </div>
              )}

              <button
                className="project-expand"
                onClick={() => setExpandedProject(isExpanded ? null : project.number)}
                aria-expanded={isExpanded}
              >
                {isExpanded ? "Show less −" : "More details +"}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <SectionHeading
        number="04"
        label="TOOLKIT"
        title="Skills & interests"
        description="Technologies and areas I'm currently building experience in."
      />

      <div className="skills-grid">
        {content.skills.map((group) => (
          <article className="skill-card" key={group.group}>
            <h3>{group.group}</h3>
            <div className="skill-list">
              {group.items.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <div className="contact-panel">
        <div className="contact-left">
          <span className="section-number">05 / CONTACT</span>
          <h2>{content.contact.heading}</h2>
          <p>{content.contact.message}</p>
        </div>

        <div className="contact-right">
          <a className="contact-email" href={`mailto:${content.contact.email}`}>
            {content.contact.email} <span>↗</span>
          </a>

          <div className="contact-links">
            <a href={`https://${content.contact.linkedin}`} target="_blank" rel="noreferrer">
              LinkedIn ↗
            </a>
            <a href={content.contact.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a href={content.contact.resume} target="_blank" rel="noreferrer">
              Resume ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer">
      <a href="#home" className="footer-brand">AS.</a>
      <span>Designed & built by {content.name}</span>
      <a href="#home">Back to top ↑</a>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
