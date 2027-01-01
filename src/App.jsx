import { useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  Menu,
  X,
  MapPin,
  Sparkles
} from "lucide-react";
import content from "./content.js";
import "./App.css";

const navItems = [
  ["About", "about"],
  ["Experience", "experience"],
  ["Projects", "projects"],
  ["Skills", "skills"],
  ["Contact", "contact"]
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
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
        <span className="brand-mark">{content.initials}</span>
        <span>{content.name}</span>
      </a>
      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>
      <nav className={menuOpen ? "nav-links open" : "nav-links"}>
        {navItems.map(([label, id]) => (
          <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
            {label}
          </a>
        ))}
        <a className="nav-contact" href="#contact" onClick={() => setMenuOpen(false)}>
          Let's talk <ArrowUpRight size={15} />
        </a>
      </nav>
    </header>
  );
}

function Home() {
  return (
    <section className="hero section-wrap" id="home">
      <div className="hero-copy">
        <div className="availability">
          <span className="status-dot" />
          {content.availability}
        </div>
        <p className="hero-kicker">HELLO, I'M</p>
        <h1>{content.name}<span className="name-period">.</span></h1>
        <h2>{content.headline}</h2>
        <p className="hero-intro">{content.intro}</p>
        <div className="hero-actions">
          <a className="button button-dark" href="#projects">
            Explore my work <ArrowUpRight size={17} />
          </a>
          <a className="text-link" href="#contact">
            Get in touch <ArrowUpRight size={16} />
          </a>
        </div>
        <div className="hero-meta">
          <span><MapPin size={15} /> {content.location}</span>
          <span><Sparkles size={15} /> Curious by nature</span>
        </div>
      </div>
      <div className="hero-art" aria-label="Decorative portfolio graphic">
        <div className="art-orbit orbit-one" />
        <div className="art-orbit orbit-two" />
        <div className="art-card">
          <span className="art-small">A LITTLE ABOUT ME</span>
          <div className="art-initials">{content.initials}</div>
          <div className="art-line" />
          <p>Curiosity → Ideas → Impact</p>
        </div>
        <span className="art-spark spark-one">✳</span>
        <span className="art-spark spark-two">✧</span>
        <span className="art-caption">Always learning. Always building.</span>
      </div>
      <a className="scroll-cue" href="#about">
        Scroll to explore <ArrowDown size={15} />
      </a>
    </section>
  );
}

function About() {
  return (
    <section className="section-wrap section-block" id="about">
      <SectionHeading
        eyebrow="01 / ABOUT"
        title={content.about.heading}
        description="The person behind the projects."
      />
      <div className="about-grid">
        <div className="about-copy">
          {content.about.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
        <aside className="education-card">
          <span className="card-label">CURRENTLY STUDYING</span>
          <div className="education-icon">UW</div>
          <h3>{content.about.education}</h3>
          <p>{content.about.degree}</p>
          <span className="education-note">Learning, building, and growing.</span>
        </aside>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section className="section-block section-tint" id="experience">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="02 / EXPERIENCE"
          title="Where I've been"
          description="A few experiences that have shaped how I learn, work, and solve problems."
        />
        <div className="experience-list">
          {content.experience.map((item, index) => (
            <article className="experience-item" key={`${item.organization}-${index}`}>
              <div className="experience-index">{String(index + 1).padStart(2, "0")}</div>
              <div className="experience-main">
                <div className="experience-topline">
                  <div>
                    <h3>{item.role}</h3>
                    <p className="organization">{item.organization}</p>
                  </div>
                  <span className="period">{item.period}</span>
                </div>
                <p className="experience-description">{item.description}</p>
                <div className="tag-row">
                  {item.tags.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Projects() {
  return (
    <section className="section-wrap section-block" id="projects">
      <SectionHeading
        eyebrow="03 / SELECTED WORK"
        title="Things I've built"
        description="A selection of projects, experiments, and research. More details coming soon."
      />
      <div className="project-grid">
        {content.projects.map((project) => (
          <article className="project-card" key={project.number}>
            <div className="project-card-top">
              <span className="project-number">{project.number}</span>
              <span className="project-category">{project.category}</span>
            </div>
            <div className="project-symbol">{project.number === "01" ? "✳" : project.number === "02" ? "◎" : project.number === "03" ? "⌁" : "↗"}</div>
            <h3>{project.name}</h3>
            <p>{project.description}</p>
            <div className="tag-row">
              {project.stack.map((tag) => <span className="tag" key={tag}>{tag}</span>)}
            </div>
            {project.link ? (
              <a className="project-link" href={project.link} target="_blank" rel="noreferrer">
                {project.linkLabel} <ArrowUpRight size={16} />
              </a>
            ) : (
              <span className="project-link muted-link">Add project link in content.js <ArrowUpRight size={16} /></span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="section-block section-tint" id="skills">
      <div className="section-wrap">
        <SectionHeading
          eyebrow="04 / TOOLKIT"
          title="Skills & interests"
          description="Tools I use and topics I'm excited to keep exploring."
        />
        <div className="skills-grid">
          {content.skills.map((group) => (
            <article className="skill-card" key={group.group}>
              <h3>{group.group}</h3>
              <div className="skill-pills">
                {group.items.map((skill) => <span key={skill}>{skill}</span>)}
              </div>
            </article>
          ))}
        </div>
        <p className="skills-note">This list is a starting point. Keep it accurate to your current experience and comfort level.</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="section-wrap section-block contact-section" id="contact">
      <SectionHeading eyebrow="05 / CONTACT" title={content.contact.heading} />
      <div className="contact-panel">
        <p>{content.contact.message}</p>

        <a className="email-link" href={`mailto:${content.contact.email}`}>
          {content.contact.email} <ArrowUpRight size={18} />
        </a>

        <div className="social-links">
          <a href={content.contact.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={17} /> LinkedIn <ArrowUpRight size={14} />
          </a>

          <a href={content.contact.github} target="_blank" rel="noreferrer">
            <Github size={17} /> GitHub <ArrowUpRight size={14} />
          </a>

          <a href={`mailto:${content.contact.email}`}>
            <Mail size={17} /> Email <ArrowUpRight size={14} />
          </a>

          <a href={content.contact.resume} target="_blank" rel="noreferrer">
            <FileText size={17} /> Resume <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="site-footer section-wrap">
      <span>© {new Date().getFullYear()} {content.name}</span>
      <a href="#home">Back to top ↑</a>
      <span>Designed & built with curiosity.</span>
    </footer>
  );
}

export default function App() {
  return (
    <>
      <Header />
      <main>
        <Home />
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
