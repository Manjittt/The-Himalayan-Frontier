
import { Link } from "react-router-dom";
import historyTopics from "../data/historyTopics.js";
import "../styles/History.css";

const History = () => {
  return (
    <main className="history-page">

      {/* HERO */}
      <section className="history-hero">
        <div className="history-hero-content">
          <span className="history-ornament">
            DISCOVER · DOCUMENT · PRESERVE
          </span>

          <h1>HISTORY</h1>

          <p>
            Exploring the historical foundations
            <br />
            of India's Himalayan frontier.
          </p>

          <div className="history-hero-meta">
            <span>HISTORICAL ARCHIVE</span>
            <span className="history-meta-divider"></span>
            <span>INDIA–TIBET FRONTIER</span>
          </div>
        </div>

        <div className="history-hero-caption">
          THE PAST SHAPES OUR UNDERSTANDING OF THE FRONTIER
        </div>
      </section>

      {/* INTRODUCTION */}
      <section className="history-intro">
        <div className="history-intro-inner">
          <div className="history-intro-heading">
            <span className="history-section-label">
              EXPLORE THE PAST
            </span>

            <h2>
              History of the
              <span> Himalayan Frontier</span>
            </h2>
          </div>

          <div className="history-intro-description">
            <p>
              Discover the historical connections, cultural exchanges,
              trade networks and documented events that have shaped
              the Himalayan frontier across generations.
            </p>

            <span className="history-intro-note">
              SIX COLLECTIONS <span>·</span> ONE HISTORICAL ARCHIVE
            </span>
          </div>
        </div>
      </section>

      {/* HISTORY COLLECTIONS */}
      <section className="history-topics-section">
        <div className="history-topics-grid">
          {historyTopics.map((topic, index) => (
            <Link
              to={`/history/${topic.slug}`}
              className="history-topic-card"
              key={topic.id}
              aria-label={`Explore ${topic.title}`}
            >
              <img
                src={topic.image}
                alt={topic.title}
                loading="lazy"
              />

              <div className="history-topic-overlay"></div>

              <div className="history-topic-top">
                <span className="history-topic-number">
                  {String(index + 1).padStart(2, "0")}
                </span>

                <span className="history-topic-label">
                  HISTORICAL COLLECTION
                </span>
              </div>

              <div className="history-topic-content">
                <h3>{topic.title}</h3>

                <span className="history-topic-arrow">
                  <i className="bi bi-arrow-up-right"></i>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ARCHIVE NOTE */}
      <section className="history-archive-note">
        <div className="history-archive-inner">
          <div className="history-archive-icon">
            <i className="bi bi-journal-bookmark"></i>
          </div>

          <div className="history-archive-text">
            <span>THE HISTORICAL ARCHIVE</span>
            <h3>Preserving knowledge. Understanding history.</h3>
            <p>
              A growing collection of historical information,
              documents and cultural records relating to the
              Himalayan frontier.
            </p>
          </div>

          <Link to="/records" className="history-archive-button">
            Explore Records
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>
      </section>

    </main>
  );
};

export default History;
