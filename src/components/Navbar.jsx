import "./Navbar.css";

function Navbar() {
  return (
    <div className="nav-bar">
      <div className="logo">
        <h2 className="shadow-text">PORTFOLIO.</h2>
      </div>

      <nav>
        <ul className="flex-items">
          <li>
            <a className="hover-style" href="#home">
              HOME
            </a>
          </li>
          <li>
            <a className="hover-style" href="#about">
              ABOUT ME
            </a>
          </li>
          <li>
            <a className="hover-style" href="#project">
              PROJECTS
            </a>
          </li>
          <li>
            <a className="hover-style" href="#service">
              SERVICES
            </a>
          </li>
        </ul>
      </nav>

      <div className="flex-items">
        <a href="">
          <svg className="icons hover-style">
            <use href="assets/svg/icons.svg#github"></use>
          </svg>
        </a>
        <a
          target="_blank"
          href="https://www.instagram.com/_faall_?igsh=MXY5emGhnemgwdw=="
        >
          <svg className="icons hover-style">
            <use href="assets/svg/icons.svg#instagram"></use>
          </svg>
        </a>
        <a href="">
          <svg className="icons hover-style">
            <use href="assets/svg/icons.svg#linkedin"></use>
          </svg>
        </a>
      </div>
    </div>
  );
}

export default Navbar;
