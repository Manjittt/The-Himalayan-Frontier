
import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <div className="hero-overlay"></div>

      <div className="hero-container">

        {/* LEFT CONTENT */}
        <div className="hero-content">
          <div className="hero-eyebrow">
            <span className="eyebrow-line"></span>
            DIGITAL KNOWLEDGE REPOSITORY
          </div>

          <h1>
            THE HIMALAYAN
            <span>FRONTIER.</span>
          </h1>

          <p className="hero-description">
            Explore the history, geography, people, culture and
            documented stories of India's Himalayan frontier
            through a curated digital archive.
          </p>

          <div className="hero-buttons">
            <Link to="/records" className="hero-btn-primary">
              Explore the Archive
              <i className="bi bi-arrow-up-right"></i>
            </Link>

            <Link to="/regions" className="hero-btn-secondary">
              Discover Regions
              <i className="bi bi-arrow-right"></i>
            </Link>
          </div>

          <div className="hero-note">
            <i className="bi bi-book-half"></i>
            <span>Research · History · Heritage · Geography</span>
          </div>
        </div>

        {/* RIGHT INFORMATION PANEL */}
        <div className="hero-side-panel">
          <div className="panel-top">
            <span>THE ARCHIVE</span>
            <i className="bi bi-arrow-up-right"></i>
          </div>

          <h3>
            Understanding the
            <span> Himalayan Frontier</span>
          </h3>

          <p>
            A knowledge space dedicated to documenting the
            region's historical connections, geography and heritage.
          </p>

          <div className="panel-divider"></div>

          <div className="panel-feature">
            <span className="panel-number">01</span>
            <div>
              <h4>Historical Records</h4>
              <p>Documents, maps and historical accounts</p>
            </div>
            <i className="bi bi-arrow-up-right"></i>
          </div>

          <div className="panel-feature">
            <span className="panel-number">02</span>
            <div>
              <h4>Frontier Geography</h4>
              <p>Mountains, valleys, passes and regions</p>
            </div>
            <i className="bi bi-arrow-up-right"></i>
          </div>

          <div className="panel-feature">
            <span className="panel-number">03</span>
            <div>
              <h4>People & Heritage</h4>
              <p>Communities, traditions and culture</p>
            </div>
            <i className="bi bi-arrow-up-right"></i>
          </div>
        </div>
      </div>

      {/* BOTTOM INFORMATION BAR */}
      <div className="hero-footer">
        <div>
          <span className="footer-dot"></span>
          AN OPEN DIGITAL KNOWLEDGE REPOSITORY
        </div>

        <span>DOCUMENTING THE HIMALAYAN FRONTIER</span>
      </div>
    </section>
  );
};

export default HeroSection;
