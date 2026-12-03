function SkillsPage({ lang, activeSkills }) {
  return (
    <section className="section">
      <h1 className="section-title">
        {lang === "id" ? "Keahlian & Teknologi" : "Skills & Technologies"}
      </h1>
      <div className="grid-container">
        {activeSkills.map((skillGroup, index) => (
          <div key={index} className="card">
            <h2>{skillGroup.category}</h2>
            <div className="tags">
              {skillGroup.items.map((item, itemIndex) => (
                <span key={itemIndex} className="tag">
                  {item}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsPage;
