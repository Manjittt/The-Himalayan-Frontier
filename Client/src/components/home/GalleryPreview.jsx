
import { Link } from "react-router-dom";
import gallery from "../../data/gallery.js";

const GalleryPreview = () => {
  const publishedImages = gallery.filter(
    (item) => item.published && item.type !== "video"
  );

  const featuredVideo = gallery.find(
    (item) => item.published && item.type === "video"
  );

  return (
    <section className="gallery-section">
      <div className="gallery-container">

        <div className="gallery-heading">
          <div>
            <span>VISUAL ARCHIVES</span>
            <h2>Through the Lens of History</h2>
            <p>
              Explore photographs, historical visuals and
              documentary collections from the Himalayan frontier.
            </p>
          </div>

          <Link to="/gallery" className="gallery-view-all">
            Explore Gallery
            <i className="bi bi-arrow-up-right"></i>
          </Link>
        </div>

        <div className="gallery-grid">
          {publishedImages.map((item, index) => (
            <Link
              to="/gallery"
              className={`gallery-card ${
                index === 0 ? "gallery-large" : ""
              }`}
              key={item.id}
            >
              <img
                src={item.thumbnail || item.src}
                alt={item.title}
              />

              <div className="gallery-overlay">
                <span>
                  {item.category.replaceAll("-", " ").toUpperCase()}
                </span>

                <h3>{item.title}</h3>

                <i className="bi bi-arrow-up-right"></i>
              </div>
            </Link>
          ))}
        </div>

        {featuredVideo && (
          <div className="gallery-video-banner">
            <div>
              <span>DOCUMENTARY COLLECTION</span>
              <h3>{featuredVideo.title}</h3>
              <p>{featuredVideo.description}</p>
            </div>

            <Link
              to="/gallery/videos"
              className="gallery-video-link"
            >
              <i className="bi bi-play-circle"></i>
              Explore Videos
            </Link>
          </div>
        )}

      </div>
    </section>
  );
};

export default GalleryPreview;
