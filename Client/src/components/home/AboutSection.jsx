
import { Link } from "react-router-dom";

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="about-container">

        {/* LEFT CONTENT */}

        <div className="about-content">

          <span className="about-label">
            ABOUT THE REPOSITORY
          </span>

          <h2>
            Preserving the Stories
            <span> of the Himalayan Frontier.</span>
          </h2>

          <div className="about-divider"></div>

          <p className="about-description">
            The Himalayan Frontier is an open digital knowledge
            repository dedicated to documenting the history,
            geography, people, culture and heritage of India's
            Himalayan regions.
          </p>

          <p className="about-description">
            Through historical records, photographs, maps,
            documents and research-based information, the
            platform brings together knowledge about the
            Himalayan frontier in one accessible place.
          </p>

          <Link to="/about" className="about-button">
            Discover Our Repository
            <i className="bi bi-arrow-right"></i>
          </Link>

        </div>

        {/* RIGHT INFORMATION PANEL */}

        <div className="about-side">

          <span className="about-side-label">
            OUR PURPOSE
          </span>

          <h3>
            Document.
            <span> Preserve.</span>
            <br />
            Understand.
          </h3>

          <p>
            Bringing together historical knowledge and
            documented information about the Himalayan
            frontier for learning and research.
          </p>

          <div className="about-side-bottom">
            <span>THE HIMALAYAN FRONTIER</span>
            <i className="bi bi-arrow-up-right"></i>
          </div>

        </div>

      </div>
    </section>
  );
};

export default AboutSection;
