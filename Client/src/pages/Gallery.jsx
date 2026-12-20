
import { useState } from "react";
import { Link } from "react-router-dom";
import gallery from "../data/gallery";
import "../styles/Gallery.css";

const Gallery = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const categories = [
    "All",
    "Landscapes",
    "Expeditions",
    "People",
    "Heritage",
    "Infrastructure",
  ];

  const filteredGallery =
    activeCategory === "All"
      ? gallery
      : gallery.filter((item) => item.category === activeCategory);

  return (
    <main className="gallery-page">

      {/* HERO SECTION */}
      <section className="gallery-hero">
        <div className="gallery-hero-content">
          <span className="gallery-eyebrow">
            THE HIMALAYAN FRONTIER · VISUAL ARCHIVE
          </span>

          <h1>Photo Gallery</h1>

          <p>
            Capturing the Landscapes, People and Heritage
            <br />
            of the Himalayan Frontier
          </p>

          <div className="gallery-hero-decoration">
            <span></span>
            <i className="bi bi-camera"></i>
            <span></span>
          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="gallery-breadcrumb">
        <Link to="/">
          <i className="bi bi-house-fill"></i>
          Home
        </Link>

        <i className="bi bi-chevron-right"></i>

        <span>Gallery</span>
      </div>

      {/* GALLERY CONTENT */}
      <section className="gallery-content">

        <div className="gallery-heading">
          <div>
            <span className="gallery-section-label">
              EXPLORE THE COLLECTION
            </span>

            <h2>
              Visual <span>Archive</span>
            </h2>
          </div>

          <p>
            Explore photographs documenting the geography,
            communities, expeditions and cultural heritage
            of India's Himalayan frontier.
          </p>
        </div>

        {/* CATEGORY FILTERS */}
        <div className="gallery-filters">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={
                activeCategory === category
                  ? "gallery-filter active"
                  : "gallery-filter"
              }
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>

        {/* IMAGE GRID */}
        <div className="gallery-grid">
          {filteredGallery.map((item, index) => (
            <a
              href={item.image}
              target="_blank"
              rel="noreferrer"
              className="gallery-card"
              key={item.id}
              aria-label={`View ${item.title}`}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
              />

              <div className="gallery-card-overlay"></div>

              <span className="gallery-card-number">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div className="gallery-card-content">
                <span className="gallery-card-category">
                  {item.category}
                </span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="gallery-view-link">
                  VIEW PHOTOGRAPH
                  <i className="bi bi-arrow-up-right"></i>
                </span>
              </div>

              <span className="gallery-expand-icon">
                <i className="bi bi-arrows-fullscreen"></i>
              </span>
            </a>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredGallery.length === 0 && (
          <div className="gallery-empty">
            <i className="bi bi-images"></i>
            <h3>No photographs found</h3>
            <p>There are no photographs in this collection yet.</p>
          </div>
        )}

        {/* BOTTOM NOTE */}
        <div className="gallery-bottom-note">
          <span>THE HIMALAYAN FRONTIER</span>
          <span>
            PHOTOGRAPHS · LANDSCAPES · PEOPLE · HERITAGE
          </span>
        </div>

      </section>
    </main>
  );
};

export default Gallery;
