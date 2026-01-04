export default function Services() {
  const services = [
    {
      title: "ISO Certification",
      desc: "ISO 9001, ISO 14001 and integrated management systems audits and certification support.",
    },
    {
      title: "Product Compliance",
      desc: "Guidance on product safety, EMC, RoHS and region-specific regulatory requirements.",
    },
    {
      title: "Inspection & Audit",
      desc: "Factory inspections, pre-shipment inspection, and compliance audits.",
    },
    {
      title: "Supplier Verification",
      desc: "Supplier due diligence, performance verification and risk assessments.",
    },
  ];

  return (
    <section className="section">
      <div className="container">
        <h2 className="section-title">Our Services</h2>
        <div className="cards">
          {services.map((s) => (
            <article key={s.title} className="card">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}