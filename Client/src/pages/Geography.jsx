
import { Link } from "react-router-dom";
import geographyTopics from "../data/geography";
import "../styles/Geography.css";

const Geography = () => {
  const quickFacts = [
    {
      icon: "bi-mountains",
      label: "Highest Peak (India)",
      value: "Kangchenjunga (8,586 m)",
    },
    {
      icon: "bi-water",
      label: "Major Rivers",
      value: "Indus, Brahmaputra, Sutlej",
    },
    {
      icon: "bi-signpost-2",
      label: "Key Pass",
      value: "Nathu La (4,310 m)",
    },
    {
      icon: "bi-tree",
      label: "Ecological Zones",
      value: "Alpine to Subtropical",
    },
  ];

  return (
    <main className="geography-page">

      {/* HERO SECTION */}
      <section className="geography-hero">
        <div className="geography-hero-content">
          <h1>Geography</h1>

          <p>
            Land of Majestic Peaks, Strategic Heights
            <br />
            and Life-Giving Rivers
          </p>

          <div className="geography-hero-decoration">
            <span></span>
            <i className="bi bi-compass"></i>
            <span></span>
          </div>
        </div>
      </section>

      

      {/* MAIN CONTENT */}
      <section className="geography-content">

        <div className="geography-main-grid">

          {/* TOPIC CARDS */}
          <div className="geography-topics">
            {geographyTopics.map((topic, index) => (
              <Link
                to={`/geography/${topic.slug}`}
                className={`geography-topic-card geography-topic-${index + 1}`}
                key={topic.id}
              >
                <img src={topic.image} alt={topic.title} loading="lazy" />

                <div className="geography-topic-overlay"></div>

                <div className="geography-topic-content">
                  <div className="geography-topic-icon">
                    <i className={`bi ${topic.icon}`}></i>
                  </div>

                  <div className="geography-topic-text">
                    <h3>{topic.title}</h3>
                    <p>{topic.description}</p>
                  </div>

                  <span className="geography-explore-button">
                    Explore <i className="bi bi-arrow-right"></i>
                  </span>
                </div>
              </Link>
            ))}
          </div>

          {/* QUICK FACTS */}
          <aside className="geography-quick-facts">
            <h3>
              <i className="bi bi-lightbulb-fill"></i>
              Quick Facts
            </h3>

            <div className="geography-facts-list">
              {quickFacts.map((fact, index) => (
                <div className="geography-fact" key={index}>
                  <i className={`bi ${fact.icon}`}></i>

                  <div>
                    <strong>{fact.label}</strong>
                    <span>{fact.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </aside>

        </div>

        {/* LOWER CONTENT */}
        <div className="geography-lower-grid">

          {/* ABOUT */}
          <section className="geography-about">
            <div className="geography-panel-heading">
              <i className="bi bi-mountains"></i>
              <h3>About the Himalayan Geography</h3>
            </div>

            <div className="geography-about-content">
              <p>
                The Himalayan frontier is a land of extremes —
                towering peaks, deep valleys, vast glaciers and
                strategic mountain passes. Its geography has shaped
                history, influenced cultures and remains central to
                understanding India's northern frontier.
              </p>

              <ul>
                <li>Diverse Terrain & Climate</li>
                <li>Strategic Geographical Importance</li>
                <li>Rich Biodiversity</li>
              </ul>

              <img
                src="/images/geography/About-the-Himalayan-Geography.jpeg"
                alt="Himalayan mountain landscape"
                loading="lazy"
              />
            </div>
          </section>

          {/* INTERACTIVE REGION */}
          <section className="geography-region-panel" id="geography-map">

            <div className="geography-panel-heading">
              <i className="bi bi-globe-asia-australia"></i>
              <h3>Interactive Himalayan Region</h3>
            </div>

            <div className="geography-region-image">
              <div className="geography-region-description">
                <p>
                  From the highest peaks to the deepest valleys —
                  explore the geographical grandeur of the Himalayan
                  frontier.
                </p>

                <Link to="/regions" className="geography-map-button">
                  <i className="bi bi-crosshair"></i>
                  Explore Map
                </Link>
              </div>
            </div>

            <div className="geography-region-categories">
              <div>
                <i className="bi bi-mountains"></i>
                <span>Peaks</span>
              </div>

              <div>
                <i className="bi bi-water"></i>
                <span>Rivers</span>
              </div>

              <div>
                <i className="bi bi-snow"></i>
                <span>Glaciers</span>
              </div>

              <div>
                <i className="bi bi-tree"></i>
                <span>Ecosystem</span>
              </div>
            </div>

          </section>

          {/* QUOTE */}
          <aside className="geography-quote">
            <i className="bi bi-quote"></i>

            <p>
              "The Himalayas are not just a mountain range,
              but a defining geographical landscape of India."
            </p>

            <span></span>
          </aside>

        </div>

      </section>
    </main>
  );
};

export default Geography;
