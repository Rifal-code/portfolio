import "./Footer.css";

function Footer() {
  return (
    <footer>
      <div className="footer-text">
        <div className="item-list">
          <div className="list-item1">
            <a href="" className="text-shadow-footer">
              GITHUB
            </a>
            <a href="" className="text-shadow-footer">
              LINKEDIN
            </a>
            <a href="" className="text-shadow-footer">
              CONTACT
            </a>
          </div>
          <br />
          <div className="list-item2">
            <a
              target="_blank"
              href="https://www.instagram.com/_faall_?igsh=MXY5emGhnemgwdw=="
              className="text-shadow-footer"
            >
              INSTAGRAM
            </a>
            <a href="" className="text-shadow-footer">
              TIKTOK
            </a>
            <a href="" className="text-shadow-footer">
              TELEGRAM
            </a>
          </div>
        </div>
        <h1 className="title text-shadow-footer">LET'S TALK</h1>
      </div>

      <div className="connect-bar">
        <ul>
          <li>
            <a
              target="_blank"
              href="https://www.instagram.com/_faall_?igsh=MXY5emGhnemgwdw=="
            >
              INSTAGRAM
            </a>
          </li>
          <li>
            <a href="">LINKEDIN</a>
          </li>
          <li>
            <a href="">GITHUB</a>
          </li>
          <li>
            <a href="">CONTACT</a>
          </li>
        </ul>
      </div>

      <div className="flex-items-footer">
        <p>
          &#169;<span>PORTFOLIO. </span>ALL RIGHTS RESSERVED
        </p>
        <p>
          DESIGN BY <span>RIFAL ABDUL GHOZALI</span>
        </p>
      </div>
    </footer>
  );
}

export default Footer;
