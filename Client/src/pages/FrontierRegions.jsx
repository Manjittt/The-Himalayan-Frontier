
import { Link } from "react-router-dom";
import "../styles/FrontierRegions.css";

const regions = [
  {
    number: "01",
    id: "ladakh",
    title: "Western Sector",
    location: "Ladakh",
    description:
      "Explore the high-altitude frontier of Ladakh, including Eastern Ladakh, Pangong Tso, Chushul, Demchok and historic mountain routes.",
    highlights: ["Eastern Ladakh", "Pangong Tso", "Chushul", "Karakoram"],
    image: "/images/Ladakh.jpeg",
    link: "/regions/ladakh",
  },
  {
    number: "02",
    id: "himachal",
    title: "Middle-Western Sector",
    location: "Himachal Pradesh",
    description:
      "Discover the frontier landscapes of Kinnaur and Spiti, the historic Shipki La route and traditional cross-border trade connections.",
    highlights: ["Kinnaur", "Spiti Valley", "Shipki La", "Sutlej River"],
    image: "/images/regions/Himachal Pradesh.jpeg",
    link: "/regions/himachal Pradesh",
  },
  {
    number: "03",
    id: "uttarakhand",
    title: "Central Sector",
    location: "Uttarakhand",
    description:
      "Explore Himalayan valleys, historic trade routes and important mountain passes connecting the region with the Tibetan plateau.",
    highlights: ["Mana Pass", "Niti Pass", "Lipulekh Pass", "Johar Valley"],
    image: "/images/regions/Uttarakhand.jpeg",
    link: "/regions/uttarakhand",
  },
  {
    number: "04",
    id: "sikkim",
    title: "Eastern Himalayan Sector",
    location: "Sikkim",
    description:
      "Study the historical geography of Sikkim, its mountain passes and the connections between the eastern Himalayas and Tibet.",
    highlights: ["Nathu La", "Jelep La", "Chumbi Valley", "Doklam"],
    image: "/images/regions/Sikkim.jpeg",
    link: "/regions/sikkim",
  },
  {
    number: "05",
    id: "arunachal",
    title: "Far Eastern Sector",
    location: "Arunachal Pradesh",
    description:
      "Explore Tawang, the eastern Himalayan landscape, Monpa cultural heritage and the historical context of the McMahon Line.",
    highlights: ["Tawang", "Bum La", "Yangtse", "Monpa Heritage"],
    image: "/images/regions/Arunachal Pradesh.jpeg",
    link: "/regions/arunachal-pradesh",
  },
];

const FrontierRegions = () => {
  return (
    <main className="frontier-regions-page">
      <section className="regions-hero">
        <div className="regions-hero-content">
          <span>EXPLORE THE FRONTIER</span>
          <h1>India–Tibet Frontier Regions</h1>
          <p>
            Discover the geography, history, culture and heritage
            of the Himalayan frontier through five editorial
            geographical sectors.
          </p>
          <a href="#frontier-sectors" className="regions-hero-link">
            Explore the Sectors
            <i className="bi bi-arrow-down"></i>
          </a>
        </div>
      </section>

      <section className="regions-introduction">
        <span className="regions-eyebrow">A GEOGRAPHICAL OVERVIEW</span>
        <h2>Understanding the Himalayan Frontier</h2>
        <p>
          From Ladakh in the west to Arunachal Pradesh in the east,
          the Himalayan frontier is shaped by mountain systems,
          river valleys, historic routes and diverse communities.
          This repository documents these connections through
          geographical, historical and cultural records.
        </p>
      </section>

      <section className="frontier-sectors" id="frontier-sectors">
        <div className="frontier-sectors-heading">
          <span>FIVE FRONTIER SECTORS</span>
          <h2>Explore the Regions</h2>
          <p>
            Select a sector to explore its landscapes, historical
            connections and cultural heritage.
          </p>
        </div>

        <div className="frontier-region-grid">
          {regions.map((region) => (
            <article className="frontier-region-card" key={region.id}>
              <div className="frontier-region-image">
                <img src={region.image} alt={region.location} />
                <span>{region.number}</span>
              </div>

              <div className="frontier-region-content">
                <span className="frontier-sector-label">
                  {region.title}
                </span>

                <h3>{region.location}</h3>
                <p>{region.description}</p>

                <div className="frontier-highlights">
                  {region.highlights.map((item) => (
                    <span key={item}>{item}</span>
                  ))}
                </div>

                <Link to={region.link} className="frontier-explore-link">
                  Explore Sector
                  <i className="bi bi-arrow-right"></i>
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="regions-note">
        <i className="bi bi-info-circle"></i>
        <p>
          These five sectors are an editorial framework used by this
          repository for organizing geographical and historical
          information. They are not an official administrative
          classification. Some parts of the India–China boundary
          remain disputed; descriptions are presented with
          appropriate historical and geographical context.
        </p>
      </section>
    </main>
  );
};

export default FrontierRegions;
