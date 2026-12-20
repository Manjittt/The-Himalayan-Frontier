
import { Link } from "react-router-dom";
import peopleCulture from "../data/peopleCulture";
import "../styles/PeopleCulture.css";

const PeopleCulture = () => {
  const quickFacts = [
    {
      icon: "bi-people",
      label: "Communities",
      value: "Diverse Himalayan communities",
    },
    {
      icon: "bi-flower1",
      label: "Religious Traditions",
      value: "Buddhism, Hinduism and others",
    },
    {
      icon: "bi-translate",
      label: "Languages",
      value: "Multiple regional languages",
    },
    {
      icon: "bi-building",
      label: "Cultural Heritage",
      value: "Monasteries, festivals and traditions",
    },
  ];

  const highlights = [
    "/images/people-culture/major-festivals.jpg",
    "/images/people-culture/rituals.jpg",
    "/images/people-culture/heritage-sites.jpg",
    "/images/people-culture/languages-and-art.jpg",
    "/images/people-culture/communities.jpg",
  ];

  return (
    <main className="people-culture-page">

      {/* HERO SECTION */}
      <section className="people-culture-hero">
        <div className="people-culture-hero-content">
          <h1>People &amp; Culture</h1>

          <p>
            Communities, Traditions and Cultural Heritage
            <br />
            of the Himalayan Frontier
          </p>

          <div className="people-culture-hero-decoration">
            <span></span>
            <i className="bi bi-compass"></i>
            <span></span>
          </div>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <section className="people-culture-content">

        {/* TOPIC CARDS GRID */}
        <div className="people-culture-topics">
          {peopleCulture.map((topic, index) => (
            <Link
              to={`/people-culture/${topic.slug}`}
              className={`people-culture-card people-culture-card-${index + 1}`}
              key={topic.id}
            >
              <img
                src={topic.image}
                alt={topic.title}
                loading="lazy"
              />

              <div className="people-culture-card-overlay"></div>

              <div className="people-culture-card-content">

                <div className="people-culture-card-icon">
                  <i className={`bi ${topic.icon}`}></i>
                </div>

                <div className="people-culture-card-text">
                  <h3>{topic.title}</h3>
                  <p>{topic.description}</p>
                </div>

                <span className="people-culture-explore">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </span>

              </div>
            </Link>
          ))}
        </div>

        {/* QUICK FACTS */}
        <aside className="people-culture-quick-facts">
          <h3>
            <i className="bi bi-lightbulb-fill"></i>
            Quick Facts
          </h3>

          <div className="people-culture-facts-list">
            {quickFacts.map((fact, index) => (
              <div className="people-culture-fact" key={index}>
                <i className={`bi ${fact.icon}`}></i>

                <div>
                  <strong>{fact.label}</strong>
                  <span>{fact.value}</span>
                </div>
              </div>
            ))}
          </div>
        </aside>

        {/* LOWER CONTENT */}
        <div className="people-culture-lower-grid">

          {/* ABOUT PEOPLE & CULTURE */}
          <section className="people-culture-about">

            <div className="people-culture-panel-heading">
              <i className="bi bi-people-fill"></i>
              <h3>About People &amp; Culture</h3>
            </div>

            <div className="people-culture-about-content">

              <img
                src="/images/people-culture/people-and-culture.jpg"
                alt="People and cultural heritage of the Himalayas"
                loading="lazy"
              />

              <Link
                to="/people-culture/people-and-culture"
                className="people-culture-know-more"
              >
                <i className="bi bi-play-fill"></i>
                Know More
              </Link>
            </div>
          </section>

          {/* CULTURAL HIGHLIGHTS */}
          <section className="people-culture-highlights">

            <div className="people-culture-panel-heading">
              <i className="bi bi-star-fill"></i>
              <h3>Cultural Highlights</h3>
            </div>

            <div className="people-culture-highlight-gallery">
              {highlights.map((image, index) => (
                <div
                  className="people-culture-highlight-image"
                  key={index}
                >
                  <img
                    src={image}
                    alt={`Himalayan cultural highlight ${index + 1}`}
                    loading="lazy"
                  />
                </div>
              ))}
            </div>

          </section>

          {/* QUOTE */}
          <aside className="people-culture-quote">
            <i className="bi bi-quote"></i>

            <p>
              "The Himalayas are not just a mountain range,
              but a home to a timeless culture and resilient people."
            
            </p>

            <span></span>
          </aside>

        </div>

      </section>
    </main>
  );
};

export default PeopleCulture;
