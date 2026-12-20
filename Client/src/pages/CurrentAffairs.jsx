
import { Link } from "react-router-dom";
import currentAffairs from "../data/currentAffairs";
import "../styles/CurrentAffairs.css";

const CurrentAffairs = () => {
  return (
    <main className="current-affairs-page">

      {/* HERO SECTION */}
      <section className="current-affairs-hero">
        <div className="current-affairs-hero-content">
          <span className="current-affairs-eyebrow">
            THE HIMALAYAN FRONTIER · CONTEMPORARY DEVELOPMENTS
          </span>

          <h1>Current Affairs</h1>

          <p>
            Insights on the Himalayan Frontier
          </p>

          <div className="current-affairs-decoration">
            <span></span>
            <i className="bi bi-compass"></i>
            <span></span>
          </div>
        </div>
      </section>

     
      {/* MAIN COLLECTION */}
      <section className="current-affairs-content">

        <div className="current-affairs-grid">

          {currentAffairs.map((item, index) => (
            <Link
              to={`/current-affairs/${item.slug}`}
              className="current-affairs-card"
              key={item.id}
              aria-label={`Explore ${item.title}`}
            >

              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />

              <div className="current-affairs-card-overlay"></div>

              <span className="current-affairs-card-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="current-affairs-card-content">

                <div className="current-affairs-card-icon">
                  <i className={`bi ${item.icon}`}></i>
                </div>

                <div className="current-affairs-card-text">
                  <h3>{item.title}</h3>
                </div>

                <span className="current-affairs-card-arrow">
                  <i className="bi bi-arrow-right"></i>
                </span>

              </div>
            </Link>
          ))}

        </div>

        {/* BOTTOM NOTE */}
        <div className="current-affairs-bottom-note">
          <span>THE HIMALAYAN FRONTIER</span>
          <span>
            CONTEMPORARY DEVELOPMENTS · GEOPOLITICS · STRATEGIC INSIGHTS
          </span>
        </div>

      </section>
    </main>
  );
};

export default CurrentAffairs;
