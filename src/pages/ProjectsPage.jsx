function ProjectsPage({ lang, filter, setFilter, filteredProjects }) {
  return (
    <section className="section">
      <h1 className="section-title">
        {lang === "id" ? "Proyek Utama" : "Main Projects"}
      </h1>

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
            <h2>{project.title}</h2>
            <p>{project.description}</p>
            <div className="tags">
              {project.tech.map((tech, techIndex) => (
                <span key={techIndex} className="tag tag-accent">
                  {tech}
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
  );
}

export default ProjectsPage;
