
import { Link } from "react-router-dom";
import categories from "../../data/categories.js";

const CategorySection = () => {
  return (
    <section className="category-section">
      <div className="section-heading">
        <span>EXPLORE THE REPOSITORY</span>
        <h2>Discover Our Categories</h2>
        <p>
          Explore the history, geography, people and records
          of India's Himalayan frontier.
        </p>
      </div>

      <div className="category-grid">
        {categories.map((category) => (
          <Link
            to={category.link}
            className="category-card"
            key={category.id}
            style={
              category.image
                ? {
                    backgroundImage: `
                      linear-gradient(
                        rgba(5, 20, 30, 0.45),
                        rgba(5, 20, 30, 0.92)
                      ),
                      url("${category.image}")
                    `,
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                    backgroundRepeat: "no-repeat",
                  }
                : undefined
            }
          >
            <div className="category-card-top">
              <i className={`bi ${category.icon}`}></i>
              <span>{category.number}</span>
            </div>

            <h3>{category.title}</h3>

            <p>{category.description}</p>

            <div className="category-explore">
              Explore Category
              <i className="bi bi-arrow-right"></i>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;

