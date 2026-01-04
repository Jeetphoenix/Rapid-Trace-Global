import React from "react";

export default function TrainingAwareness() {
  return (
    <div className="page training-page">

      {/* Hero / banner section */}
      <div className="page-hero">
        <div className="page-hero-inner container">
          <h1>Awareness</h1>
          <div className="breadcrumb">Home &nbsp; &gt; &nbsp; Awareness</div>
          <hr />
        </div>
      </div>

      {/* Main two-column section: content left, contact card right */}
      <section className="training-section">
        <div className="container training-grid">

          <div className="training-content">
            <h2>Awareness</h2>
            <p>
              Awareness Training provides employees with an understanding of
              standards pertinent to their roles. This training equips them
              with the knowledge and principles needed to support compliance
              and quality improvement within the organization, fostering a
              culture of adherence to recognized industry standards.
            </p>

            <p>
              Awareness Training is an educational program designed to
              familiarize employees within an organization with the standards
              relevant to their roles. Awareness Training ensures that
              employees understand the principles, requirements, and
              objectives of standards, enabling them to contribute to
              compliance and continuous improvement efforts within the
              organization.
               {/* It helps individuals become aware of their
              responsibilities and how they can align their work with
              standards to meet quality, environmental, and other specified
              requirements. */}
            </p>

            <section className="training-outline">
              <h3>What you'll learn</h3>
              <ul>
                <li>Core concepts and definitions</li>
                <li>Practical examples and case studies</li>
                <li>How to apply principles at work</li>
              </ul>
            </section>
          </div>

          <aside className="contact-card">
            <div className="contact-card-inner">
              <div className="pill">GET IN TOUCH</div>
              <h3 className="contact-title">Contact Me</h3>

              <form className="contact-form">
                <input type="text" placeholder="Full Name" />
                <input type="email" placeholder="Email Address" />
                <input type="text" placeholder="Cell Phone" />
                <input type="text" placeholder="Subject" />
                <textarea placeholder="Message"></textarea>
                <div style={{ marginTop: 12 }}>
                  <button className="btn primary">Send Message</button>
                </div>
              </form>
            </div>
          </aside>

        </div>
      </section>

    </div>
  );
}

