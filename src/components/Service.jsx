import "./Service.css";

function Service() {
  return (
    <section id="service">
      <h1 className="sect-title shadow-text">THE SERVICES WE PROVIDE</h1>

      <p>
        I AM RIFAL ABDUL GHOZALI IS A TALENTED FREELANCE WEB DEVELOPER KNOWIN
        FOR HIS CREATIVE PROWESS AND EXPERTIS.I AM RIFAL ABDUL GHOZALI
      </p>
      <div className="service-list">
        <div className="list">
          <span className="arrow hover-style">1</span>
          <h3 className="hover-style">UIUX</h3>
          <svg className="hover-style arrow">
            <use href="assets/svg/icons.svg#arrow-down-right"></use>
          </svg>
        </div>

        <div className="list">
          <span className="arrow hover-style">2</span>
          <h3 className="hover-style">WEB DESIGN</h3>
          <svg className="hover-style arrow">
            <use href="assets/svg/icons.svg#arrow-down-right"></use>
          </svg>
        </div>

        <div className="list">
          <span className="arrow hover-style">3</span>
          <h3 className="hover-style">LANDING PAGE DESIGN</h3>
          <svg className="hover-style arrow">
            <use href="assets/svg/icons.svg#arrow-down-right"></use>
          </svg>
        </div>

        <div className="list">
          <span className="arrow hover-style">4</span>
          <h3 className="hover-style">MOBAILE APP</h3>
          <svg className="hover-style arrow">
            <use href="assets/svg/icons.svg#arrow-down-right"></use>
          </svg>
        </div>
      </div>
    </section>
  );
}

export default Service;
