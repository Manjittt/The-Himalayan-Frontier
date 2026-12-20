
import { Link } from "react-router-dom";
import records from "../../data/records.js";

const RecordsSection = () => {
  const publishedRecords = records.filter(
    (record) => record.published
  );

  return (
    <section className="records-section">
      <div className="records-container">

        <div className="section-heading">
          <span>DOCUMENTATION & ARCHIVES</span>
          <h2>Historical Records & Archives</h2>
          <p>
            Explore historical maps, geographical documents,
            cultural records and important references from
            the Himalayan frontier.
          </p>
        </div>

        <div className="records-grid">
          {publishedRecords.map((record) => (
            <article className="record-card" key={record.id}>

              <div className="record-image">
                <img
                  src={record.image}
                  alt={record.title}
                />
                <span className="record-type">
                  {record.type}
                </span>
              </div>

              <div className="record-content">
                <div className="record-meta">
                  <span>{record.category.toUpperCase()}</span>
                  <span>{record.year}</span>
                </div>

                <h3>{record.title}</h3>

                <p>{record.description}</p>

                <Link
                  to={`/records/${record.slug}`}
                  className="record-link"
                >
                  Explore Record
                  <i className="bi bi-arrow-right"></i>
                </Link>
              </div>

            </article>
          ))}
        </div>

        <div className="records-footer">
          <Link to="/records" className="records-button">
            View All Records
            <i className="bi bi-arrow-right"></i>
          </Link>
        </div>

      </div>
    </section>
  );
};

export default RecordsSection;
