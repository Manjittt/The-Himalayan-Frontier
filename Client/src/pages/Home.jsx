
import { Link } from "react-router-dom";
import "../styles/Home.css";

const categories = [
  {
    number: "01",
    title: "History",
    description: "Journeys through time—kingdoms, trade routes, battles and events that shaped the frontier.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSB96N_vG5INGYRJnyHEFKxEIYcXyN4VOaVazfPLv_QIOPwPTeuQwvmXMiC&s=10",
    link: "/history",
    label: "HISTORICAL ARCHIVE",
  },
  {
    number: "02",
    title: "Expeditions",
    description: "Tales of exploration, high-altitude journeys and remarkable human endeavours.",
    image: "https://v.greattibettour.com/photos/20180408/tibet-trekking-everest-base-camp-78324.jpg",
    link: "/expeditions",
    label: "JOURNEYS & EXPLORATION",
  },
  {
    number: "03",
    title: "Geography",
    description: "Mountains, rivers, passes and landscapes that make this one of the world's most breathtaking regions.",
    image: "https://china2go.com/wp-content/webp-express/webp-images/doc-root/wp-content/uploads/2026/03/tibet-travel-guide-how-many-days-e1791286929506.jpg.webp",
    link: "/geography",
    label: "LAND & TERRAIN",
  },
  {
    number: "04",
    title: "People & Culture",
    description: "Communities, traditions, languages and ways of life that thrive in harmony with the mountains.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMgwuNp57Zg0hr3YN_mAFAW4duY7z7Lymgw7Z6b5fi-2nNQgXDOD5vMGyv&s=10",
    link: "/people-culture",
    label: "HERITAGE & COMMUNITIES",
  },
  {
    number: "05",
    title: "Stories",
    description: "Firsthand accounts and untold tales from those who have lived and travelled this frontier.",
    image: "https://cdn11.bigcommerce.com/s-q39b4/images/stencil/original/products/8450/236498/9780804850186.website__79298.1567540914.jpg?c=2",
    link: "/stories",
    label: "VOICES & MEMORIES",
  },
  {
    number: "06",
    title: "Current Affairs",
    description: "What's happening across the Himalayan borderlands—development, environment, security and more.",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTl0D0HpeweKcmcuwU5iWMJ0b66BGqOplMwiih7a7YfWA&s=10",
    link: "/current-affairs",
    label: "FRONTIER TODAY",
  },
];

const galleryImages = [
  "/images/Ladakh.jpeg",
  "/images/gallery/mountain-passes.jpg",
  "/images/gallery/himalayan-valleys.jpg",
  "/images/gallery/frontier-roads.jpg",
  "/images/gallery/himalayan-range.jpg",
  "/images/gallery/high-altitude-life.jpg",
  "/images/gallery/mountain-expedition.jpg",
  "/images/gallery/architectural-heritage.jpg",
];

const Home = () => {
  return (
    <main className="home-page">

      {/* =====================================
          HERO SECTION
      ===================================== */}

      <section className="home-hero">

        <div className="home-hero-overlay"></div>

        <div className="home-hero-content">

          <span className="home-hero-eyebrow">
            EXPLORING INDIA'S NORTHERN FRONTIERS
          </span>

          <h1>
            The Himalayan
            <span>Frontier</span>
          </h1>

          <div className="home-hero-divider">
            <span></span>
            <i className="bi bi-compass"></i>
            <span></span>
          </div>

          <h2>
            Where mountains, people, history
            <br />
            and journeys meet.
          </h2>

          <p>
            A land of towering peaks and timeless valleys.
            Explore the stories, expeditions, heritage and
            living traditions that define India's Himalayan
            borderlands.
          </p>

          <Link to="/regions" className="home-explore-button">
            <i className="bi bi-compass"></i>
            EXPLORE THE FRONTIER
          </Link>

        </div>

        {/* HERO STATISTICS */}

        <div className="home-hero-stats">

          <div className="home-stat-item">
            <i className="bi bi-mountains"></i>
            <div>
              <strong>~2,500 KM</strong>
              <span>Mountain Frontier</span>
            </div>
          </div>

          <div className="home-stat-item">
            <i className="bi bi-bank"></i>
            <div>
              <strong>150+</strong>
              <span>Historic Passes</span>
            </div>
          </div>

          <div className="home-stat-item">
            <i className="bi bi-buildings"></i>
            <div>
              <strong>500+</strong>
              <span>Borderland Settlements</span>
            </div>
          </div>

          <div className="home-stat-item">
            <i className="bi bi-snow"></i>
            <div>
              <strong>Glaciers, Rivers</strong>
              <span>& Valleys</span>
            </div>
          </div>

          <div className="home-stat-item">
            <i className="bi bi-binoculars"></i>
            <div>
              <strong>Countless Stories</strong>
              <span>of Courage & Resilience</span>
            </div>
          </div>

        </div>

      </section>


      {/* =====================================
          CATEGORY CARDS
      ===================================== */}

      <section className="home-categories">

        <div className="home-category-grid">

          {categories.map((item) => (

            <Link
              to={item.link}
              className="home-category-card"
              key={item.number}
            >

              <div className="home-category-image">
                <img src={item.image} alt={item.title} />
              </div>

              <div className="home-category-overlay"></div>

              <div className="home-category-top">
                <span className="home-category-number">
                  {item.number}
                </span>

                <span className="home-category-label">
                  {item.label}
                </span>
              </div>

              <div className="home-category-content">

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="home-category-arrow">
                  <i className="bi bi-arrow-right"></i>
                </span>

              </div>

            </Link>

          ))}

        </div>

      </section>


      {/* =====================================
          FEATURED CONTENT
      ===================================== */}

      <section className="home-featured">

        <div className="home-feature-grid">

          {/* MAP FEATURE */}

          <article className="home-feature-card home-map-card">

            <div className="home-feature-text">

              <span className="home-feature-label">
                EXPLORE THE HIMALAYAS
              </span>

              <h2>Map</h2>

              <p>
                Discover places, passes, routes, historic
                sites and stories on our interactive map.
              </p>

              <Link to="/regions" className="home-feature-button">
                <i className="bi bi-geo-alt"></i>
                EXPLORE MAP
              </Link>

            </div>

            <div className="home-feature-image">
              <img
                src="https://www.levelupias.com/media/image.png"
                alt="Map of the Himalayan frontier"
              />
            </div>

          </article>


          {/* FEATURED STORY */}

          <article className="home-feature-card home-story-card">

            <div className="home-feature-text">

              <span className="home-feature-label">
                FEATURED STORY
              </span>

              <h2>
                Echoes of an Ancient Route:
                <span>The Journey to Mana</span>
              </h2>

              <p>
                A timeless high-altitude trail, sacred
                legends and the resilience of a people
                who have called these mountains home
                for centuries.
              </p>

              <Link to="/stories" className="home-feature-link">
                READ THE STORY
                <i className="bi bi-arrow-right"></i>
              </Link>

            </div>

            <div className="home-feature-image">
              <img
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUz4bo1uU5geDc7YjhqwkIvMCfdPFEeUV1MV7BrSyrCzlSn0tdQ99lGSwI&s=10"
                alt="Mountain trail in the Himalayas"
              />
            </div>

          </article>


          {/* ARCHIVE FEATURE */}

          <article className="home-feature-card home-records-card">

            <div className="home-feature-text">

              <span className="home-feature-label">
                FROM THE ARCHIVES
              </span>

              <h2>Timeless Records</h2>

              <p>
                Browse rare maps, documents, photographs
                and expedition records from our curated archive.
              </p>

              <Link to="/records" className="home-feature-link">
                EXPLORE ARCHIVES
                <i className="bi bi-arrow-right"></i>
              </Link>

            </div>

            <div className="home-feature-image">
              <img
                src="https://cdn.dribbble.com/userupload/21456131/file/original-4aee5e0300167c0e4e0afdd2886d03f5.png?resize=752x&vertical=center"
                alt="Himalayan Frontier archive emblem"
              />
            </div>

          </article>

        </div>

      </section>


      {/* =====================================
          STAY CONNECTED & GALLERY
      ===================================== */}

      <section className="home-connect">

        <div className="home-connect-info">

          <i className="bi bi-envelope-paper"></i>

          <div>
            <h3>Stay Connected</h3>
            <p>Insights, stories and updates from the frontier.</p>
          </div>

          <Link to="/stories" className="home-subscribe-button">
            EXPLORE STORIES
          </Link>

        </div>

        <div className="home-gallery-strip">

          {galleryImages.map((image, index) => (

            <Link
              to="/gallery"
              className="home-gallery-item"
              key={index}
            >
              <img
                src={image}
                alt={`Himalayan Frontier gallery ${index + 1}`}
                loading="lazy"
              />
            </Link>

          ))}

        </div>

      </section>

    </main>
  );
};

export default Home;
