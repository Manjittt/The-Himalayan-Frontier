
import { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/Records.css";

const records = [
  {
    id: 1,
    title: "Historical Trade Routes of Ladakh",
    category: "Historical Documents",
    region: "Ladakh",
    year: "Historical",
    description:
      "An overview of traditional trade routes connecting Ladakh with Tibet and Central Asia.",
    type: "Document",
    icon: "bi-file-earmark-text",
  },
  {
    id: 2,
    title: "The Himalayan Mountain Passes",
    category: "Maps & Geography",
    region: "Himalayan Region",
    year: "Reference",
    description:
      "A geographical reference to important mountain passes and routes across the Himalayan frontier.",
    type: "Map",
    icon: "bi-map",
  },
  {
    id: 3,
    title: "Cultural Heritage of Tawang",
    category: "Culture & Heritage",
    region: "Arunachal Pradesh",
    year: "Reference",
    description:
      "An introduction to the cultural traditions, monasteries and heritage of the Tawang region.",
    type: "Research",
    icon: "bi-journal-richtext",
  },
  {
    id: 4,
    title: "Nathu La: Historical Connections",
    category: "Historical Documents",
    region: "Sikkim",
    year: "Historical",
    description:
      "Historical background of Nathu La and its role in Himalayan trade and cultural exchange.",
    type: "Document",
    icon: "bi-file-earmark-text",
  },
  {
    id: 5,
    title: "Traditional Communities of Spiti",
    category: "Culture & Heritage",
    region: "Himachal Pradesh",
    year: "Reference",
    description:
      "An introduction to the cultural identity, traditional architecture and community life of Spiti.",
    type: "Research",
    icon: "bi-people",
  },
  {
    id: 6,
    title: "India–Tibet Frontier Geography",
    category: "Maps & Geography",
    region: "Himalayan Region",
    year: "Reference",
    description:
      "A geographical introduction to the mountain systems, valleys and river networks of the frontier.",
    type: "Map",
    icon: "bi-globe-asia-australia",
  },
];

const categories = [
  "All Records",
  "Historical Documents",
  "Maps & Geography",
  "Culture & Heritage",
];

const Records = () => {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All Records");

  const filteredRecords = records.filter((record) => {
    const matchesSearch =
      record.title.toLowerCase().includes(search.toLowerCase()) ||
      record.region.toLowerCase().includes(search.toLowerCase()) ||
      record.description.toLowerCase().includes(search.toLowerCase());

    const matchesCategory =
      selectedCategory === "All Records" ||
      record.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  return (
    <main className="records-page">

      <section className="records-hero">
        <div>
          <span>THE DIGITAL ARCHIVE</span>
          <h1>Historical Records & Documents</h1>
          <p>
            Explore historical references, geographical materials,
            maps and cultural records documenting the Himalayan frontier.
          </p>
        </div>
      </section>

      <section className="records-intro">
        <span>EXPLORE THE COLLECTION</span>
        <h2>A Knowledge Repository</h2>
        <p>
          Discover organized information about the history,
          geography, communities and heritage of the India–Tibet
          Himalayan frontier.
        </p>
      </section>

      <section className="records-library">

        <div className="records-toolbar">
          <div className="records-search">
            <i className="bi bi-search"></i>
            <input
              type="text"
              placeholder="Search records, regions or topics..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <span className="records-count">
            {filteredRecords.length} Records Found
          </span>
        </div>

        <div className="records-categories">
          {categories.map((category) => (
            <button
              key={category}
              className={
                selectedCategory === category ? "active" : ""
              }
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="records-grid">
          {filteredRecords.length > 0 ? (
            filteredRecords.map((record) => (
              <article className="record-card" key={record.id}>
                <div className="record-icon">
                  <i className={`bi ${record.icon}`}></i>
                </div>

                <div className="record-meta">
                  <span>{record.category}</span>
                  <span>{record.type}</span>
                </div>

                <h3>{record.title}</h3>
                <p>{record.description}</p>

                <div className="record-footer">
                  <span>
                    <i className="bi bi-geo-alt"></i>
                    {record.region}
                  </span>

                  <span>{record.year}</span>
                </div>
              </article>
            ))
          ) : (
            <div className="records-empty">
              <i className="bi bi-search"></i>
              <h3>No records found</h3>
              <p>Try another search term or category.</p>
            </div>
          )}
        </div>

      </section>

      <section className="records-back">
        <Link to="/regions">
          <i className="bi bi-arrow-left"></i>
          Explore Frontier Regions
        </Link>
      </section>

    </main>
  );
};

export default Records;
