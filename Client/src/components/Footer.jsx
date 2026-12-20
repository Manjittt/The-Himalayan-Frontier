
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="site-footer">

      <div className="footer-container">

        {/* BRAND */}

        <div className="footer-brand">

          <span className="footer-eyebrow">
            INDIA–TIBET FRONTIER
          </span>

          <h2>
            THE HIMALAYAN
            <span> FRONTIER.</span>
          </h2>

          <p>
            A digital knowledge repository documenting the
            history, geography, people, culture and heritage
            of India's Himalayan frontier.
          </p>

          <div className="footer-brand-line"></div>

          <span className="footer-brand-note">
            DOCUMENTING THE FRONTIER · PRESERVING HISTORY
          </span>

        </div>


        {/* EXPLORE */}

        <div className="footer-column">
          <h4>EXPLORE</h4>

          <Link to="/">Home</Link>
          <Link to="/regions">Himalayan Regions</Link>
          <Link to="/categories">Categories</Link>
          <Link to="/gallery">Photo & Video Gallery</Link>
        </div>


        {/* KNOWLEDGE */}

        <div className="footer-column">
          <h4>KNOWLEDGE</h4>

          <Link to="/history">History</Link>
          <Link to="/geography">Geography</Link>
          <Link to="/people-culture">People & Culture</Link>
          <Link to="/records">Historical Records</Link>
        </div>


        {/* REPOSITORY */}

        <div className="footer-column">
          <h4>REPOSITORY</h4>

          <Link to="/stories">Frontier Stories</Link>
          <Link to="/expeditions">Expeditions</Link>
          <Link to="/current-affairs">Current Affairs</Link>
          <Link to="/about">About Us</Link>
        </div>

      </div>


      {/* REPOSITORY INFORMATION */}

      <div className="footer-information">

        <div className="footer-info-item">
          <span className="footer-info-number">05</span>
          <div>
            <strong>FRONTIER SECTORS</strong>
            <p>Western to Far Eastern Himalayas</p>
          </div>
        </div>

        <div className="footer-info-item">
          <span className="footer-info-number">01</span>
          <div>
            <strong>DIGITAL REPOSITORY</strong>
            <p>History, geography and heritage</p>
          </div>
        </div>

        <div className="footer-info-item">
          <span className="footer-info-number">∞</span>
          <div>
            <strong>KNOWLEDGE PRESERVED</strong>
            <p>For learning and research</p>
          </div>
        </div>

      </div>


      {/* COPYRIGHT */}

      <div className="footer-bottom">

        <p>
          © {new Date().getFullYear()} The Himalayan Frontier.
          All rights reserved.
        </p>

        <span>
          AN OPEN DIGITAL KNOWLEDGE REPOSITORY
        </span>

      </div>

    </footer>
  );
};

export default Footer;
