import { Link } from "react-router-dom";
import stories from "../data/stories";
import "../styles/Stories.css";

const Stories = () => {
  const quickFacts = [
    "Major conflicts: 1947–48, 1962, 1965, 1971",
    "Key battles: Rezang La, Nathu La",
    "Indian heroes: Major Shaitan Singh and others",
    "Legacy: Courage, sacrifice and service",
  ];

  return (
    <main className="stories-page">

      {/* HERO SECTION */}
      <section className="stories-hero">
        <div className="stories-hero-content">
          <span className="stories-hero-eyebrow">
            THE HIMALAYAN FRONTIER
          </span>

          <h1>Stories</h1>

          <div className="stories-title-decoration">
            <span></span>
            <i className="bi bi-compass"></i>
            <span></span>
          </div>

          <p>
            Wars, Courage and Untold Tales
            <br />
            from the Himalayan Frontier
          </p>
        </div>
      </section>

     

      {/* STORY COLLECTIONS */}
      <section className="stories-collections">
        <div className="stories-grid">
          {stories.map((item) => (
            <Link
              to={`/stories/${item.slug}`}
              className="story-card"
              key={item.id}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />

              <div className="story-card-overlay"></div>

              <div className="story-card-number">
                {item.number}
              </div>

              <div className="story-card-content">
                <div className="story-card-icon">
                  <i className={`bi ${item.icon}`}></i>
                </div>

                <div className="story-card-text">
                  <h3>{item.title}</h3>
                  <p>{item.subtitle}</p>
                </div>

                <span className="story-card-button">
                  Explore
                  <i className="bi bi-arrow-right"></i>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* INFORMATION PANELS */}
      <section className="stories-information">

        {/* ABOUT */}
        <div className="stories-info-card stories-about-card">
          <div className="stories-info-heading">
            <i className="bi bi-mountains"></i>
            <h3>About the Stories</h3>
          </div>

          <div className="stories-about-content">
            <div className="stories-about-image"></div>

            <div className="stories-about-text">
              <p>
                The Stories section brings together accounts of courage,
                sacrifice and life in the Himalayan frontier. Explore
                historical events, military experiences, distinguished
                service and the human stories behind the region's history.
              </p>

              <Link to="/history" className="stories-info-button">
                Know More
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>

        {/* FEATURED STORY */}
        <div className="stories-info-card stories-featured-card">
          <div className="stories-info-heading">
            <i className="bi bi-star-fill"></i>
            <h3>Featured Story</h3>
          </div>

          <div className="stories-featured-content">
            <img
              src="/images/stories/featured-story.jpg"
              alt="Himalayan military history"
              loading="lazy"
            />

            <div>
              <span className="stories-featured-label">
                HISTORICAL ACCOUNT
              </span>

              <h4>The 1962 War: Lessons from the Himalayas</h4>

              <p>
                An account of resilience, sacrifice and the enduring
                challenges of high-altitude frontier warfare.
              </p>

              <Link to="/stories/1962-war">
                Read More
                <i className="bi bi-arrow-right"></i>
              </Link>
            </div>
          </div>
        </div>

        {/* QUICK FACTS */}
        <div className="stories-info-card stories-facts-card">
          <div className="stories-info-heading">
            <i className="bi bi-lightbulb-fill"></i>
            <h3>Quick Facts</h3>
          </div>

          <ul>
            {quickFacts.map((fact, index) => (
              <li key={index}>
                <i className="bi bi-diamond-fill"></i>
                <span>{fact}</span>
              </li>
            ))}
          </ul>
        </div>

      </section>
    </main>
  );
};

export default Stories;