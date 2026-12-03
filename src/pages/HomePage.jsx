import { Link } from "react-router-dom";
import StrokeText from "../StrokeText";

function HomePage({ lang, activeProfile }) {
  return (
    <header className="hero">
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
        <Link to="/projects" className="btn btn-primary">
          {lang === "id" ? "Lihat Proyek" : "View Projects"}
        </Link>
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
  );
}

export default HomePage;
