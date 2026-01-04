export default function Industries() {
  const items = [
    "Manufacturing",
    "Food & Beverage",
    "Healthcare",
    "Construction",
    "Oil & Gas",
    "Consumer Goods",
  ];

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Industries We Serve</h2>
        <div className="grid">
          {items.map((i) => (
            <div className="industry-card" key={i}>
              <h3>{i}</h3>
              <p>Solutions tailored for {i} sector compliance and quality assurance.</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}