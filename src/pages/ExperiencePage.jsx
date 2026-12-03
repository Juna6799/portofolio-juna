function ExperiencePage({ lang, activeExperience }) {
  return (
    <section className="section">
      <h1 className="section-title">
        {lang === "id" ? "Pendidikan & Pengalaman" : "Education & Experience"}
      </h1>
      <div className="timeline">
        {activeExperience.map((exp, index) => (
          <div key={index} className="card timeline-item">
            <span className="period">{exp.period}</span>
            <h2>{exp.title}</h2>
            <h3>{exp.place}</h3>
            <ul>
              {exp.points.map((point, pointIndex) => (
                <li key={pointIndex}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ExperiencePage;
