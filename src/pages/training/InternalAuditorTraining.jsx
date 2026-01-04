import React from "react";

export default function InternalAuditorTraining() {
  return (
    <div className="page training-page">

      {/* Hero / banner section */}
      <div className="page-hero">
        <div className="page-hero-inner container">
          <h1>Internal Auditor Training</h1>
          <div className="breadcrumb">Home &nbsp; &gt; &nbsp; Internal Auditor Training</div>
          <hr />
        </div>
      </div>

      {/* Main two-column section: content left, contact card right */}
      <section className="training-section">
        <div className="container training-grid">

          <div className="training-content">
            <h2 className="training-main-title">Internal Auditor Training</h2>
            <p className="training-intro">
              Internal auditing is an independent consulting activity designed to improve a company's operations. It involves evaluating an organisation's risk management, control, and governance processes by following the ISO standard's requirements. Internal auditing is fundamental to maintaining consistent compliance with your implemented standard.
            </p>
            <p className="training-intro">
              Any certified business must undertake internal audits throughout the year to ensure they stay in conformance with the requirements of the standard.
            </p>

            <h3 className="training-subtitle">What Is The Need For Internal Auditor Training</h3>
            
            <div className="training-list">
              <div className="training-list-item">
                <span className="check-icon">✓</span>
                <p>Assessing operational processes and management</p>
              </div>

              <div className="training-list-item">
                <span className="check-icon">✓</span>
                <p>Ensuring compliance with laws and regulations</p>
              </div>

              <div className="training-list-item">
                <span className="check-icon">✓</span>
                <p>Identifying and managing risks</p>
              </div>

              <div className="training-list-item">
                <span className="check-icon">✓</span>
                <p>Ensuring company objectives are being met</p>
              </div>

              <div className="training-list-item">
                <span className="check-icon">✓</span>
                <p>Monitoring financial reporting</p>
              </div>

              <div className="training-list-item">
                <span className="check-icon">✓</span>
                <p>Assuring and providing confidence to stakeholders</p>
              </div>
            </div>

            <h3 className="training-subtitle">Who Can Become An Internal Auditor</h3>

            <div className="training-point">
              <span className="check-icon">✓</span>
              <p>
                Internal auditor training is suitable for people who wish to acquire expertise in conducting internal audits that adhere to standards.
              </p>
            </div>

            <div className="training-point">
              <span className="check-icon">✓</span>
              <p>
                This includes personnel in charge of maintaining management systems, those responsible for internal audits, and personnel preparing for their annual surveillance audit.
              </p>
            </div>

          </div>

          <aside className="contact-card">
            <div className="contact-card-inner">
              <div className="contact-pill">GET IN TOUCH</div>
              <h3 className="contact-title">Contact Me</h3>

              <form className="contact-form">
                <input type="text" placeholder="Full Name" className="form-input" />
                <input type="email" placeholder="Email Address" className="form-input" />
                <input type="text" placeholder="Cell Phone" className="form-input" />
                <input type="text" placeholder="Subject" className="form-input" />
                <textarea placeholder="Message" className="form-textarea"></textarea>
                <button type="submit" className="btn-submit">Send Message</button>
              </form>
            </div>
          </aside>

        </div>
      </section>

    </div>
  );
}