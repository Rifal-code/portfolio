import "./Project.css";

function Project() {
  return (
    <section id="project">
      <div className="heading-sect">
        <h1 className="sect-title shadow-text">FEATURED PROJECT</h1>
      </div>

      <div className="btn-bar">
        <div className="btn-list">
          <button className="btns hover-style" id="project-btn">
            PROJECT
          </button>
          <button className="btns hover-style" id="certificate-btn">
            CERTIFICATE
          </button>
        </div>
        <svg className="hover-style arrow">
          <use href="assets/svg/icons.svg#arrow-down-right"></use>
        </svg>
      </div>
    </section>
  );
}

export default Project
