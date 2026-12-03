function ContactPage({ lang, activeProfile }) {
  return (
    <section className="footer">
      <h1>{lang === "id" ? "Mari Terhubung" : "Let's Connect"}</h1>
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
    </section>
  );
}

export default ContactPage;
