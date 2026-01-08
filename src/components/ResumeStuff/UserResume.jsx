import "./resume.css";

export default function UserResume({ general, education, experience, skills }) {
  if (!general) return null;

  return (
    <section id="user-resume">
      <header id="resume-header">
        <h1 className="resume-name">{general.name}</h1>
        <p className="resume-contact">
          {general.phoneNumber && <span>{general.phoneNumber}</span>}
          {general.email && <span>{general.email}</span>}
          {general.github && <span>{general.github}</span>}
        </p>
      </header>
      {education.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-header">Education</h2>
          {education.map((el, index) => (
            <div className="resume-section-item" key={`edu-${index}`}>
              <div className="item-header">
                <p className="item-main">
                  {el.instituteName} — {el.degree}
                </p>
                <p className="item-date">
                  {el.startDate} – {el.endDate}
                </p>
              </div>
              <p className="item-sub">Grade: {el.grade}</p>
            </div>
          ))}
        </section>
      )}
      {experience.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-header">Experience</h2>
          {experience.map((el, index) => (
            <div className="resume-section-item" key={`exp-${index}`}>
              <div className="item-header">
                <p className="item-main">
                  {el.jobRole} — {el.companyName}
                </p>
                <p className="item-date">
                  {el.startDate} – {el.endDate}
                </p>
              </div>
              <p className="item-sub">{el.description}</p>
            </div>
          ))}
        </section>
      )}
      {skills.length > 0 && (
        <section className="resume-section">
          <h2 className="resume-section-header">Skills</h2>
          <div className="skills-grid">
            {skills.map((el, index) => (
              <div className="skill-chip" key={`skill-${index}`}>
                <strong>{el.skillType}:</strong> {el.skillNames}
              </div>
            ))}
          </div>
        </section>
      )}
    </section>
  );
}
