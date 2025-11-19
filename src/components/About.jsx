import "./About.css";

function About() {
  return (
    <section id="about">
      <div className="container">
        <div className="heading-sect">
          <h1 className="sect-title shadow-text">ABOUT</h1>

          <svg className="hover-style arrow arrow-about">
            <use href="assets/svg/icons.svg#arrow-down-right"></use>
          </svg>
        </div>

        <p>
          I AM RIFAL ABDUL GHOZALI IS A TALENTED FREELANCE WEB DEVELOPER KNOWIN
          FOR HIS CREATIVE PROWESS AND TECHNICAL EXPERTIS.
        </p>
      </div>

      <div className="stats-container">
        <div className="stat-item">
          <h2>5M+</h2>
          <p>SUCCESS PROJECT</p>
        </div>
        <div className="stat-item">
          <h2>3K+</h2>
          <p>PRODUCT LAUNCHES</p>
        </div>
        <div className="stat-item">
          <h2>16+</h2>
          <p>YEARS EXPERIENCE</p>
        </div>
      </div>
    </section>
  );
}

export default About;
