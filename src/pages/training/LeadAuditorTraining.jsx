import React from "react";

export default function LeadAuditorTraining() {
  return (
    <div className="page training-page">

      {/* Hero / banner section */}
      <div className="page-hero">
        <div className="page-hero-inner container">
          <h1>Lead Auditor Training</h1>
          <div className="breadcrumb">Home &nbsp; &gt; &nbsp; Lead Auditor Training</div>
          <hr />
        </div>
      </div>

      {/* Main two-column section: content left, contact card right */}
      <section className="training-section">
        <div className="container training-grid">

          <div className="training-content">
            <h2 className="training-main-title">Lead Auditor Training</h2>
            <p className="training-intro">
              The certified lead auditor designation is a professional
              certification for audit team leaders working for certification
              bodies or performing supplier audits for large organizations.
            </p>

            <h3 className="training-subtitle">Why Is A Lead Auditor Necessary?</h3>
            
            <div className="training-point">
              <span className="check-icon">✓</span>
              <p>
                During the training, attendees engage in practical activities
                such as role-playing, individual and group case studies, and
                homework. These exercises prepare them to handle unforeseen
                scenarios that may arise in their auditing work.
              </p>
            </div>

            <div className="training-point">
              <span className="check-icon">✓</span>
              <p>
                During the training, attendees engage in practical activities
                such as role-playing, individual and group case studies, and
                homework. These exercises prepare them to handle unforeseen
                scenarios that may arise in their auditing work.
              </p>
            </div>

            <div className="training-point">
              <span className="check-icon">✓</span>
              <p>
                Participating in a lead auditor training program equips
                individuals with the necessary knowledge and skills to become
                effective auditors. This includes understanding the audit
                process and conducting a competent audit that adheres to ISO
                standards. Additionally, the training equips participants with
                the ability to identify non-conformities and create accurate
                audit reports.
              </p>
            </div>

            <h3 className="training-subtitle">Benefits Of A Lead Auditor</h3>

            <div className="training-point">
              <span className="check-icon">✓</span>
              <p>
                Being a lead auditor enhances an individual's professional
                profile, demonstrating their auditing expertise and ability to
                lead audits. Moreover, it opens up new career prospects by
                allowing them to take on more demanding roles and
                responsibilities in their field.
              </p>
            </div>

            <div className="training-point">
              <span className="check-icon">✓</span>
              <p>
                Attending a Lead Auditor course can help your organization expand by lowering risks and costs.
              </p>
            </div>

            <div className="training-point">
              <span className="check-icon">✓</span>
              <p>
                It also boosts the company's credibility in the eyes of customers, suppliers, and regulators. This training improves product quality and service processes, which helps to increase customer happiness.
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