
import { Link } from "react-router-dom";
import regions from "../../data/regions.js";

const RegionSection = () => {
  return (
    <section className="region-section">
      <div className="region-container">

        <div className="section-heading">
          <span>EXPLORE THE FRONTIER</span>
          <h2>Himalayan Regions</h2>
          <p>
            Discover the history, geography and cultural heritage
            of the five Himalayan frontier sectors.
          </p>
        </div>

        <div className="region-grid">
          {regions.map((region) => (
            <div className="region-card" key={region.id}>

              <div className="region-image">
                <img
                  src={region.image}
                  alt={region.location}
                />

                <span className="region-number">
                  {region.number}
                </span>
              </div>

              <div className="region-content">

                <span className="region-sector">
                  {region.name}
                </span>

                <h3>{region.location}</h3>

                <p>{region.description}</p>

                <Link
                  to={`/regions/${region.slug}`}
                  className="region-link"
                >
                  Explore Region
                  <i className="bi bi-arrow-right"></i>
                </Link>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default RegionSection;
