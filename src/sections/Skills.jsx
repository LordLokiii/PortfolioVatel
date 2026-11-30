
const skillCategories = [
    {
      number: "01",
      title: "Hospitality",
      skills: [
        "Food & Beverage Service",
        "Culinary Operations",
        "Guest Experience",
        "Restaurant Operations",
        "Customer Service",
      ],
    },
    {
      number: "02",
      title: "Management",
      skills: [
        "Teamwork",
        "Operations Management",
        "Project Management",
        "Problem Solving",
        "Communication",
      ],
    },
    {
      number: "03",
      title: "Finance",
      skills: [
        "Accounting",
        "Financial Analysis",
        "Business Analysis",
      ],
    },
    {
      number: "04",
      title: "Technology",
      skills: [
        "React",
        "JavaScript",
        "Spring Boot",
        "WPF",
        "Data Analysis",
        "STATA",
      ],
    },
  ];
  
  function Skills() {
    return (
      <section className="skills" id="skills">
  
        <div className="skills-heading">
          <p className="section-label">WHAT I BRING</p>
  
          <h2>
            Skills & <span>Expertise.</span>
          </h2>
  
          <p>
            A combination of hospitality knowledge,
            business understanding and technical skills.
          </p>
        </div>
  
        <div className="skills-grid">
  
          {skillCategories.map((category) => (
            <div className="skill-card" key={category.number}>
  
              <span className="skill-number">
                {category.number}
              </span>
  
              <h3>{category.title}</h3>
  
              <ul>
                {category.skills.map((skill) => (
                  <li key={skill}>{skill}</li>
                ))}
              </ul>
  
            </div>
          ))}
  
        </div>
  
      </section>
    );
  }
  
  export default Skills;
  