
import { Link, useParams, Navigate } from "react-router-dom";
import "../styles/RegionDetails.css";

const regionData = {
  ladakh: {
    name: "Ladakh",
    sector: "Western Sector",
    image: "/images/regions/Ladakh.jpeg",
    subtitle: "The Western Himalayan Frontier",
    description:
      "Ladakh occupies a significant position in the western Himalayas. Its high-altitude landscape, mountain passes, valleys and historical routes have shaped centuries of connections with Tibet and Central Asia.",
    geography:
      "Ladakh is characterized by high mountain ranges, cold desert landscapes, river valleys and high-altitude lakes. The Indus River is one of the major geographical features of the region.",
    places: ["Eastern Ladakh", "Pangong Tso", "Chushul", "Demchok", "Karakoram"],
    history:
      "Ladakh historically served as an important centre of trade and cultural exchange between the Indian subcontinent, Tibet and Central Asia. Ancient caravan routes connected its settlements with neighbouring regions.",
    culture:
      "Ladakh has a distinctive cultural heritage shaped by Tibetan Buddhist traditions, local languages, monasteries, festivals, traditional architecture and Himalayan communities.",
  },

  "himachal-pradesh": {
    name: "Himachal Pradesh",
    sector: "Middle-Western Sector",
    image: "/images/regions/Himachal.jpeg",
    subtitle: "The Kinnaur–Spiti Frontier",
    description:
      "The Himalayan districts of Kinnaur and Lahaul-Spiti preserve important geographical, historical and cultural connections with Tibet.",
    geography:
      "The region includes rugged mountain ranges, high-altitude valleys, glaciers and river systems, particularly the Sutlej and Spiti.",
    places: ["Kinnaur", "Spiti Valley", "Shipki La", "Sutlej River"],
    history:
      "Historic trade routes through Shipki La connected communities in present-day Himachal Pradesh with western Tibet. These routes facilitated the exchange of goods and ideas.",
    culture:
      "The region reflects a rich blend of Himalayan and Tibetan cultural influences, including monasteries, traditional festivals, architecture and local languages.",
  },

  uttarakhand: {
    name: "Uttarakhand",
    sector: "Central Sector",
    image: "/images/regions/Uttarakhand.jpeg",
    subtitle: "The Central Himalayan Frontier",
    description:
      "Uttarakhand's northern valleys have long-standing geographical, religious and commercial connections with the Tibetan plateau.",
    geography:
      "The region contains high mountain ranges, glaciers, river valleys and historic mountain passes that connect Himalayan settlements.",
    places: ["Mana Pass", "Niti Pass", "Lipulekh Pass", "Johar Valley"],
    history:
      "Traditional trade routes connected communities across the high Himalayas. These routes also supported religious journeys and cultural exchanges.",
    culture:
      "The frontier communities preserve distinctive traditions, languages, seasonal practices, architecture and cultural connections across the Himalayas.",
  },

  sikkim: {
    name: "Sikkim",
    sector: "Eastern Himalayan Sector",
    image: "/images/regions/Sikkim.jpeg",
    subtitle: "The Eastern Himalayan Gateway",
    description:
      "Sikkim occupies an important geographical position in the eastern Himalayas, with historic connections to Tibet through mountain passes and cultural networks.",
    geography:
      "The region is shaped by the Eastern Himalayas, high mountain landscapes, river valleys and routes connecting Sikkim with the Tibetan plateau.",
    places: ["Nathu La", "Jelep La", "Chumbi Valley", "Doklam"],
    history:
      "Sikkim's history includes political, religious and commercial relationships with Tibet. Historic mountain routes supported trade and cultural interaction.",
    culture:
      "Sikkim's cultural heritage reflects Lepcha, Bhutia and Nepali traditions, alongside longstanding Himalayan Buddhist influences.",
  },

  "arunachal-pradesh": {
    name: "Arunachal Pradesh",
    sector: "Far Eastern Sector",
    image: "/images/regions/Arunachal.jpeg",
    subtitle: "The Eastern Himalayan Frontier",
    description:
      "Arunachal Pradesh represents the far eastern part of the Himalayan frontier, with important historical, geographical and cultural connections to Tibet.",
    geography:
      "The region includes high mountain ranges, deep river valleys, forested landscapes and settlements across the eastern Himalayas.",
    places: ["Tawang", "Bum La", "Yangtse", "Se La"],
    history:
      "The region has a complex history involving Himalayan communities, Tibetan cultural connections and the historical context of the McMahon Line.",
    culture:
      "The Monpa and other indigenous communities preserve distinctive languages, festivals, monasteries, traditional knowledge and cultural practices.",
  },
};

const RegionDetails = () => {
  const { regionId } = useParams();

  const region = regionData[regionId];

  if (!region) {
    return <Navigate to="/regions" replace />;
  }

  return (
    <main className="region-details-page">

      <section
        className="region-details-hero"
        style={{
          backgroundImage: `linear-gradient(rgba(9,22,36,.65), rgba(9,22,36,.8)), url("${region.image}")`,
        }}
      >
        <div className="region-details-hero-content">
          <span>{region.sector}</span>
          <h1>{region.name}</h1>
          <p>{region.subtitle}</p>

          <Link to="/regions" className="region-back-link">
            <i className="bi bi-arrow-left"></i>
            All Frontier Regions
          </Link>
        </div>
      </section>

      <section className="region-overview">
        <div className="region-detail-heading">
          <span>REGIONAL OVERVIEW</span>
          <h2>Understanding {region.name}</h2>
        </div>

        <p>{region.description}</p>
      </section>

      <section className="region-geography">
        <div className="region-detail-container">
          <div className="region-detail-text">
            <span>LANDSCAPE & TERRAIN</span>
            <h2>Geography</h2>
            <p>{region.geography}</p>
          </div>

          <div className="region-detail-image">
            <img src={region.image} alt={`${region.name} landscape`} />
          </div>
        </div>
      </section>

      <section className="region-places">
        <div className="region-detail-heading">
          <span>GEOGRAPHICAL HIGHLIGHTS</span>
          <h2>Important Places</h2>
        </div>

        <div className="region-place-grid">
          {region.places.map((place, index) => (
            <div className="region-place-card" key={place}>
              <span>0{index + 1}</span>
              <h3>{place}</h3>
            </div>
          ))}
        </div>
      </section>

      <section className="region-history-culture">
        <article>
          <span>HISTORICAL BACKGROUND</span>
          <h2>History & Connections</h2>
          <p>{region.history}</p>
        </article>

        <article>
          <span>LIVING HERITAGE</span>
          <h2>People & Culture</h2>
          <p>{region.culture}</p>
        </article>
      </section>

      <section className="region-records-cta">
        <span>EXPLORE THE ARCHIVE</span>
        <h2>Discover the Stories of {region.name}</h2>
        <p>
          Explore historical documents, photographs, maps and
          cultural records related to this frontier region.
        </p>
        <Link to="/records">
          Explore Archive Records
          <i className="bi bi-arrow-right"></i>
        </Link>
      </section>

    </main>
  );
};

export default RegionDetails;
