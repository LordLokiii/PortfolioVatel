
const experiences = [
    {
      period: "USA",
      role: "Culinary Trainee",
      company: "Kiawah Island Golf Resort",
      location: "South Carolina, United States",
      description:
        "Developing culinary skills through food preparation, kitchen operations, teamwork and exposure to American culinary practices.",
    },
    {
      period: "Madagascar",
      role: "Food & Beverage Service Trainee",
      company: "Ikopa Hotel",
      location: "Madagascar",
      description:
        "Guest reception, table service, restaurant operations, beverage preparation and customer experience.",
    },
    {
      period: "Madagascar",
      role: "Operations Intern",
      company: "Professional Operations Experience",
      location: "Madagascar",
      description:
        "Discovering operational processes, organizational practices and day-to-day business activities.",
    },
  ];
  
  function Experience() {
    return (
      <section className="experience" id="experience">
  
        <div className="experience-heading">
          <p className="section-label">MY CAREER JOURNEY</p>
          <h2>Professional <span>Experience.</span></h2>
          <p>
            Every experience has contributed to my
            professional growth and understanding of
            hospitality and business operations.
          </p>
        </div>
  
        <div className="experience-list">
  
          {experiences.map((item, index) => (
            <div className="experience-card" key={index}>
  
              <div className="experience-number">
                0{index + 1}
              </div>
  
              <div className="experience-info">
                <span className="experience-period">
                  {item.period}
                </span>
  
                <h3>{item.role}</h3>
  
                <h4>{item.company}</h4>
  
                <p className="experience-location">
                  {item.location}
                </p>
  
                <p className="experience-description">
                  {item.description}
                </p>
              </div>
  
            </div>
          ))}
  
        </div>
  
      </section>
    );
  }
  
  export default Experience;
  