import { useEffect, useState } from "react";
import { Link, Navigate, NavLink, Route, Routes, useLocation } from "react-router-dom";
import FoldText from "./FoldText";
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
import ContactPage from "./pages/ContactPage";
import ExperiencePage from "./pages/ExperiencePage";
import HomePage from "./pages/HomePage";
import ProjectsPage from "./pages/ProjectsPage";
import SkillsPage from "./pages/SkillsPage";
import "./App.css";

function App() {
  const [filter, setFilter] = useState("All");
  const [lang, setLang] = useState("id");
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  const activeProfile = lang === "id" ? profileData : profileDataEn;
  const activeSkills = lang === "id" ? skillsData : skillsDataEn;
  const sourceProjects = lang === "id" ? projectsData : projectsDataEn;
  const activeExperience = lang === "id" ? experienceData : experienceDataEn;

  const filteredProjects =
    filter === "All"
      ? sourceProjects
      : sourceProjects.filter((project) =>
          project.tech.some((tech) => tech.toLowerCase().includes(filter.toLowerCase()))
        );

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [location.pathname]);

  const navItems = [
    { to: "/", label: lang === "id" ? "Tentang" : "About", end: true },
    {
      to: "/experience",
      label: lang === "id" ? "Pendidikan & Pengalaman" : "Education & Experience",
    },
    { to: "/skills", label: lang === "id" ? "Keahlian" : "Skills" },
    { to: "/projects", label: lang === "id" ? "Proyek" : "Projects" },
    { to: "/contact", label: lang === "id" ? "Kontak" : "Contact" },
  ];

  const pageContext = {
    lang,
    activeProfile,
    activeSkills,
    activeExperience,
    filter,
    setFilter,
    filteredProjects,
  };

  return (
    <div className="app-container">
      <nav className="navbar" aria-label={lang === "id" ? "Navigasi utama" : "Main navigation"}>
        <Link
          to="/"
          className="nav-brand-link"
          aria-label={lang === "id" ? "Beranda portofolio" : "Portfolio home"}
          onClick={() => setMenuOpen(false)}
        >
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
        </Link>

        <div id="mobile-navigation" className={`nav-menu ${menuOpen ? "is-open" : ""}`}>
          <ul className="nav-links">
            {navItems.map(({ to, label, end }) => (
              <li key={to}>
                <NavLink
                  to={to}
                  end={end}
                  className={({ isActive }) => (isActive ? "active" : undefined)}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="lang-switcher" aria-label={lang === "id" ? "Bahasa" : "Language"}>
            <button
              type="button"
              className={`filter-btn ${lang === "id" ? "active" : ""}`}
              aria-pressed={lang === "id"}
              onClick={() => setLang("id")}
            >
              ID
            </button>
            <button
              type="button"
              className={`filter-btn ${lang === "en" ? "active" : ""}`}
              aria-pressed={lang === "en"}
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

      <main>
        <Routes>
          <Route path="/" element={<HomePage {...pageContext} />} />
          <Route path="/experience" element={<ExperiencePage {...pageContext} />} />
          <Route path="/skills" element={<SkillsPage {...pageContext} />} />
          <Route path="/projects" element={<ProjectsPage {...pageContext} />} />
          <Route path="/contact" element={<ContactPage {...pageContext} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
