
const education = [
    {
      period: "2024 — 2026",
      degree: "MBA in International Hotel Management",
      institution: "Vatel Madagascar",
      location: "Antananarivo, Madagascar",
      description:
        "Advanced studies in international hotel management, hospitality operations, tourism development and strategic management."
    },
    {
      period: "Previous studies",
      degree: "Bachelor's Degree in Management",
      institution: "Specialization in Finance & Accounting",
      location: "Madagascar",
      description:
        "Academic background in financial management, accounting, business analysis and organizational management."
    },
    {
      period: "Continuous learning",
      degree: "Technology & Digital Skills",
      institution: "Independent Learning",
      location: "Self-directed education",
      description:
        "Developing practical skills in web development, programming, data analysis and digital solutions."
    }
  ];
  
  function Education() {
    return (
      <section className="education" id="education">
  
        <div className="education-heading">
          <p className="section-label">ACADEMIC BACKGROUND</p>
  
          <h2>
            Education & <span>Learning.</span>
          </h2>
  
          <p>
            My academic journey combines management,
            finance, hospitality and technology.
          </p>
        </div>
  
        <div className="education-list">
          {education.map((item, index) => (
            <article className="education-card" key={index}>
  
              <div className="education-period">
                {item.period}
              </div>
  
              <div className="education-info">
                <span className="education-number">
                  0{index + 1}
                </span>
  
                <h3>{item.degree}</h3>
  
                <h4>{item.institution}</h4>
  
                <p className="education-location">
                  {item.location}
                </p>
  
                <p className="education-description">
                  {item.description}
                </p>
              </div>
  
            </article>
          ))}
        </div>
  
      </section>
    );
  }
  
  export default Education;
  