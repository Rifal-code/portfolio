import "./Hero.css";
import heroImg from "../assets/image/avatar.jpg";

function Hero() {
  return (
    <section id="home">
      <div className="heading-text">
        <h1 className="title shadow-text">EXPLORE MY</h1>
        <h1 className="title shadow-text">PORTFOLIO</h1>
      </div>

      <div className="container">
        <div className="figure-text">
          <h3>WEB DEVELOPER EST.2000</h3>
          <svg className="hover-style arrow">
            <use href="assets/svg/icons.svg#arrow-down-right"></use>
          </svg>
        </div>

        <div className="avatar">
          <img src={ heroImg } alt="avatar" />
        </div>

        <div className="second-text">
          <p>
            I AM RIFAL ABDUL GHOZALI PASSIONATE ABOUT CREATING WEBSITE TAD STAND
            OUT FROM THE CROWD
          </p>

          <div>
            <h4>UIUX</h4>
            <h4>WEB DESIGN</h4>
            <h4>LANDING PAGE</h4>
            <h4>UI DESIGN FIGMA</h4>
            <h4>EXPERT WEBFLOW</h4>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
