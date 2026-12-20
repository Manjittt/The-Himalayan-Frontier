
import { Link } from "react-router-dom";
import articles from "../../data/articles.js";

const FeaturedStory = () => {
  const featuredArticle = articles.find(
    (article) => article.featured && article.published
  );

  if (!featuredArticle) return null;

  return (
    <section className="featured-section">
      <div className="featured-container">

        <div className="featured-image">
          <img
            src={featuredArticle.image}
            alt={featuredArticle.title}
          />

          <span className="featured-image-label">
            FEATURED ARCHIVE
          </span>
        </div>

        <div className="featured-content">
          <span className="featured-tag">
            {featuredArticle.category.toUpperCase()}
          </span>

          <h2>{featuredArticle.title}</h2>

          <p>{featuredArticle.excerpt}</p>

          <div className="featured-meta">
            <span>
              <i className="bi bi-book"></i>
              {featuredArticle.author}
            </span>

            <span>
              <i className="bi bi-globe"></i>
              {featuredArticle.region.replaceAll("-", " ")}
            </span>
          </div>

          <Link
            to={`/articles/${featuredArticle.slug}`}
            className="featured-button"
          >
            Explore Historical Records
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default FeaturedStory;
