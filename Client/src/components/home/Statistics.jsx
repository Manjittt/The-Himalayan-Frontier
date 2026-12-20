
const Statistics = () => {
  const stats = [
    { number: "08", label: "Knowledge Categories" },
    { number: "105", label: "Himalayan Regions" },
    { number: "200+", label: "Historical Records" },
    { number: "50+", label: "Photographs & Maps" },
  ];

  return (
    <section className="statistics-section">
      <div className="statistics-container">
        {stats.map((item, index) => (
          <div className="stat-item" key={index}>
            <h2>{item.number}</h2>
            <p>{item.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Statistics;
