
import Reveal from "../components/Reveal";

function About() {
  return (
    <section className="about" id="about">

      <div className="about-heading">

        <Reveal>
          <p className="section-label">GET TO KNOW ME</p>
        </Reveal>

        <Reveal delay={0.15}>
          <h2>
            A multidisciplinary background,
            <span> one professional vision.</span>
          </h2>
        </Reveal>

      </div>

      <div className="about-content">

        {/* LEFT COLUMN */}
        <Reveal
          direction="left"
          delay={0.2}
          className="about-intro"
        >
          <h3>Who I am</h3>

          <p>
            I am a hospitality management graduate with a
            background in finance, accounting and technology.
            My journey has allowed me to develop a versatile
            perspective on business operations and customer
            experience.
          </p>

          <p>
            Through my academic studies and professional
            experiences in food and beverage service and
            culinary operations, I have developed a strong
            interest in hospitality management, operational
            excellence and international service standards.
          </p>

          <p>
            I am motivated by continuous learning, cultural
            exchange and the opportunity to contribute to
            meaningful guest experiences.
          </p>
        </Reveal>

        {/* RIGHT COLUMN */}
        <div className="about-details">

          <Reveal
            direction="right"
            delay={0.25}
            className="about-item"
          >
            <span>01</span>
            <div>
              <h3>Management & Finance</h3>
              <p>
                A foundation in management, finance,
                accounting and business analysis.
              </p>
            </div>
          </Reveal>

          <Reveal
            direction="right"
            delay={0.4}
            className="about-item"
          >
            <span>02</span>
            <div>
              <h3>Hospitality</h3>
              <p>
                International Hotel Management, food and
                beverage service, and culinary operations.
              </p>
            </div>
          </Reveal>

          <Reveal
            direction="right"
            delay={0.55}
            className="about-item"
          >
            <span>03</span>
            <div>
              <h3>Technology</h3>
              <p>
                Web development, data analysis and
                digital problem-solving.
              </p>
            </div>
          </Reveal>

        </div>

      </div>

    </section>
  );
}

export default About;
