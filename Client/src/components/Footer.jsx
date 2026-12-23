
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        {/* BRAND SECTION */}
        <div className="footer-brand">

          <div className="footer-brand-top">

            <svg
              className="footer-mountain"
              viewBox="0 0 190 75"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M5 65 L48 34 L67 42 L105 7 L124 28 L137 24 L185 65"
                stroke="#87939a"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M91 20 L105 7 L116 20"
                stroke="#aab2b6"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>

            <p className="footer-quote">
              "The mountains stand silent,
              <br />
              but they remember everything."
            </p>

          </div>

          <p className="footer-copyright">
            © {new Date().getFullYear()} Himalayan Frontier.
            All Rights Reserved.
          </p>

        </div>


        {/* EXPLORE */}
        <div className="footer-column">
          <h4>EXPLORE</h4>

          <Link to="/history">History</Link>
          <Link to="/expeditions">Expeditions</Link>
          <Link to="/geography">Geography</Link>
          <Link to="/regions">Himalayan Regions</Link>
        </div>


        {/* DISCOVER */}
        <div className="footer-column">
          <h4>DISCOVER</h4>

          <Link to="/people-culture">People & Culture</Link>
          <Link to="/stories">Stories</Link>
          <Link to="/current-affairs">Current Affairs</Link>
        </div>


        {/* RESOURCES */}
        <div className="footer-column">
          <h4>RESOURCES</h4>

          <Link to="/records">Maps & Documents</Link>
          <Link to="/records">Research & References</Link>
          <Link to="/records">Historical Records</Link>
        </div>


        {/* CONNECT */}
        <div className="footer-column footer-connect">
          <h4>CONNECT</h4>

          <div className="footer-socials">

            <a href="#" aria-label="Facebook">
              <i className="bi bi-facebook"></i>
            </a>

            <a href="#" aria-label="Instagram">
              <i className="bi bi-instagram"></i>
            </a>

            <a href="#" aria-label="YouTube">
              <i className="bi bi-youtube"></i>
            </a>

            <a href="#" aria-label="X">
              <i className="bi bi-twitter-x"></i>
            </a>

            <a href="mailto:contact@example.com" aria-label="Email">
              <i className="bi bi-envelope"></i>
            </a>

          </div>
        </div>


        {/* ABOUT */}
        <div className="footer-column footer-about">
          <h4>ABOUT</h4>

          <Link to="/about">About This Project</Link>
          <Link to="/about">Contributor</Link>
          <Link to="/about">Contact</Link>

          <div className="footer-legal">
            <Link to="/privacy-policy">Privacy Policy</Link>
            <span>|</span>
            <Link to="/terms">Terms of Use</Link>
            <span>|</span>
            <Link to="/disclaimer">Disclaimer</Link>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
