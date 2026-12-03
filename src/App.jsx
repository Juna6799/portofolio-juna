import { useState } from "react";
import FoldText from "./FoldText";
import StrokeText from "./StrokeText";
import {
  profileData,
  profileDataEn,
  skillsData,
  skillsDataEn,
  projectsData,
  projectsDataEn,
  experienceData,
  experienceDataEn,
} from "./data/portfolioData";
import "./App.css";

function App() {
  const [filter, setFilter] = useState("All");
  const [lang, setLang] = useState("id");
  const [menuOpen, setMenuOpen] = useState(false);

  const activeProfile = lang === "id" ? profileData : profileDataEn;
  const activeSkills = lang === "id" ? skillsData : skillsDataEn;
  const sourceProjects = lang === "id" ? projectsData : projectsDataEn;
  const activeExperience = lang === "id" ? experienceData : experienceDataEn;

  const filteredProjects =
    filter === "All"
      ? sourceProjects
      : sourceProjects.filter((project) =>
          project.tech.some((t) => t.toLowerCase().includes(filter.toLowerCase()))
        );

  return (
    <div className="app-container">
      <nav className="navbar">
        <FoldText
          text="Portofolio Valentino"
          foldStyle="paper"
          splitBy="char"
          hinge="top"
          trigger="mount"
          foldAngle={75}
          duration={0.55}
          stagger={0.025}
          staggerFrom="start"
          fontSize="1.5rem"
          fontWeight={700}
          color="var(--primary)"
          className="nav-brand"
        />
        <div id="mobile-navigation" className={`nav-menu ${menuOpen ? "is-open" : ""}`}>
          <ul className="nav-links">
            <li>
              <a href="#about" onClick={() => setMenuOpen(false)}>
                {lang === "id" ? "Tentang" : "About"}
              </a>
            </li>
            <li>
              <a href="#experience" onClick={() => setMenuOpen(false)}>
                {lang === "id" ? "Pendidikan & Pengalaman" : "Education & Experience"}
              </a>
            </li>
            <li>
              <a href="#skills" onClick={() => setMenuOpen(false)}>
                {lang === "id" ? "Keahlian" : "Skills"}
              </a>
            </li>
            <li>
              <a href="#projects" onClick={() => setMenuOpen(false)}>
                {lang === "id" ? "Proyek" : "Projects"}
              </a>
            </li>
            <li>
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                {lang === "id" ? "Kontak" : "Contact"}
              </a>
            </li>
          </ul>

          <div className="lang-switcher">
            <button
              type="button"
              className={`filter-btn ${lang === "id" ? "active" : ""}`}
              onClick={() => setLang("id")}
            >
              ID
            </button>
            <button
              type="button"
              className={`filter-btn ${lang === "en" ? "active" : ""}`}
              onClick={() => setLang("en")}
            >
              EN
            </button>
          </div>
        </div>

        <button
          type="button"
          className="hamburger-button"
          aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={menuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setMenuOpen((isOpen) => !isOpen)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      <header id="about" className="hero">
        <p className="hero-greeting">
          {lang === "id" ? "Halo Perkenalkan Nama Saya" : "Hi, My Name Is"}
        </p>
        <StrokeText
          key={lang}
          text={activeProfile.name}
          trigger="mount"
          strokeColor="var(--primary)"
          fillColor="var(--text-main)"
          strokeStyle="solid"
          strokeWidth={1.8}
          drawDuration={1.4}
          fillDelay={0.2}
          stagger={0.03}
          fillMode="wipe"
          wipeFrom="left"
          fontSize={52}
          fontWeight={800}
          letterSpacing={-1}
          hoverRedraw
          className="hero-title-stroke"
        />
        <h2 className="hero-subtitle">{activeProfile.role}</h2>
        <p className="hero-desc">{activeProfile.summary}</p>
        <div className="hero-buttons">
          <a href="#projects" className="btn btn-primary">
            {lang === "id" ? "Lihat Proyek" : "View Projects"}
          </a>
          <a
            href={activeProfile.github}
            target="_blank"
            rel="noreferrer"
            className="btn btn-outline"
          >
            {lang === "id" ? "GitHub Saya" : "My GitHub"}
          </a>
        </div>
      </header>

      <section id="experience" className="section">
        <h2 className="section-title">
          {lang === "id" ? "Pendidikan & Pengalaman" : "Education & Experience"}
        </h2>
        <div className="timeline">
          {activeExperience.map((exp, index) => (
            <div key={index} className="card timeline-item">
              <span className="period">{exp.period}</span>
              <h3>{exp.title}</h3>
              <h4>{exp.place}</h4>
              <ul>
                {exp.points.map((pt, idx) => (
                  <li key={idx}>{pt}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section id="skills" className="section">
        <h2 className="section-title">
          {lang === "id" ? "Keahlian & Teknologi" : "Skills & Technologies"}
        </h2>
        <div className="grid-container">
          {activeSkills.map((skillGroup, index) => (
            <div key={index} className="card">
              <h3>{skillGroup.category}</h3>
              <div className="tags">
                {skillGroup.items.map((item, idx) => (
                  <span key={idx} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="projects" className="section">
        <h2 className="section-title">
          {lang === "id" ? "Proyek Utama" : "Main Projects"}
        </h2>

        <div className="filter-group">
          {["All", "Laravel", "Flutter", "MySQL"].map((tech) => (
            <button
              key={tech}
              type="button"
              className={`filter-btn ${filter === tech ? "active" : ""}`}
              onClick={() => setFilter(tech)}
            >
              {tech === "All" && lang === "id" ? "Semua" : tech}
            </button>
          ))}
        </div>

        <div className="grid-container">
          {filteredProjects.map((project, index) => (
            <div key={index} className="card project-card">
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="tags">
                {project.tech.map((t, idx) => (
                  <span key={idx} className="tag tag-accent">
                    {t}
                  </span>
                ))}
              </div>
              <a
                href={project.githubLink}
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                {lang === "id" ? "Lihat Kode di GitHub →" : "View Code on GitHub →"}
              </a>
            </div>
          ))}
        </div>
      </section>

      <footer id="contact" className="footer">
        <h2>{lang === "id" ? "Mari Terhubung" : "Let's Connect"}</h2>
        <p>
          {lang === "id"
            ? "Tertarik berkolaborasi atau berdiskusi seputar pengembangan web & mobile?"
            : "Interested in collaborating or discussing web & mobile development?"}
        </p>
        <div className="contact-info">
          <a href={`mailto:${activeProfile.email}`} className="btn btn-primary">
            Email: {activeProfile.email}
          </a>
          <p className="location-text">
            {activeProfile.location} • {activeProfile.phone}
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;