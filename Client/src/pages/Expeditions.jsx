
import { Link } from "react-router-dom";
import expeditions from "../data/expeditions";
import "../styles/Expeditions.css";

const Expeditions = () => {
  return (
    <main className="expeditions-page">

      {/* HERO SECTION */}
      <section className="expeditions-hero">
        <div className="expeditions-hero-content">

          <span className="expeditions-eyebrow">
            THE HIMALAYAN FRONTIER · EXPLORATION ARCHIVE
          </span>

          <h1>Expeditions</h1>

          <p>
            Journeys that shaped our understanding
            <br />
            of the Himalayan frontier.
          </p>

          <div className="expeditions-hero-decoration">
            <span></span>
            <i className="bi bi-compass"></i>
            <span></span>
          </div>

          <div className="expeditions-hero-meta">
            <span>EXPEDITION COLLECTIONS</span>
            <span className="expeditions-meta-divider"></span>
            <span>HISTORY · EXPLORATION · DISCOVERY</span>
          </div>

        </div>
      </section>

      {/* COLLECTIONS SECTION */}
      <section className="expeditions-collections">

        <div className="expeditions-section-heading">

          <div>
            <span className="expeditions-section-label">
              EXPLORE THE ARCHIVE
            </span>

            <h2>
              Expeditions & <span>Explorations</span>
            </h2>
          </div>

          <p>
            Discover documented journeys, mountain expeditions,
            geographical exploration and the people who helped
            expand knowledge of the Himalayan region.
          </p>

        </div>

        {/* EXPEDITION GRID */}
        <div className="expeditions-grid">

          {expeditions.map((item, index) => {
            const isWide = index === 6;

            return (
              <Link
                to={`/expeditions/${item.slug}`}
                className={`expedition-card ${
                  isWide ? "expedition-wide-card" : ""
                }`}
                key={item.id}
                aria-label={`Explore ${item.title}`}
              >

                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                />

                <div className="expedition-card-overlay"></div>

                {/* CARD TOP */}
                <div className="expedition-card-top">

                  <span className="expedition-card-number">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <span className="expedition-card-label">
                    EXPEDITION ARCHIVE
                  </span>

                </div>

                {/* CARD CONTENT */}
                <div className="expedition-card-content">

                  <div>
                    <h3>{item.title}</h3>

                    <span className="expedition-card-explore">
                      EXPLORE COLLECTION
                    </span>
                  </div>

                  <div className="expedition-card-arrow">
                    <i className="bi bi-arrow-up-right"></i>
                  </div>

                </div>

              </Link>
            );
          })}

        </div>

        {/* COLLECTION FOOTNOTE */}
        <div className="expeditions-bottom-note">
          <span>THE HIMALAYAN FRONTIER</span>

          <span>
            DOCUMENTING JOURNEYS · PRESERVING HISTORY
          </span>
        </div>

      </section>

    </main>
  );
};

export default Expeditions;
