import { motion } from "framer-motion";

export default function Home() {
  return (
    <main>
      <motion.section
        className="hero"
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="container hero-inner">
          <div className="hero-copy">
            <h1>Trusted Certification & Compliance Services Worldwide</h1>
            <p>
              We help organizations achieve international standards through
              ISO certification, product compliance, inspection and supplier
              verification services.
            </p>
            <div className="hero-actions">
              <a className="btn primary" href="/contact">Get Started</a>
              <a className="btn ghost" href="/services">Our Services</a>
            </div>
          </div>

          <div className="hero-media">
            <div className="hero-card">
              <h3>ISO Certification</h3>
              <p>Guidance and audits for ISO 9001, ISO 14001 and more.</p>
            </div>
          </div>
        </div>
      </motion.section>

      <section className="section services-section">
        <div className="container">
          <div className="section-header">
            <span className="pill">OUR SERVICES</span>
            <h2 className="section-title">We Offer A Wide Range Of Services</h2>
          </div>

          <div className="services-grid">
            <div className="services-media">
              <div className="media-card">
                <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=80&auto=format&fit=crop" alt="services" />
                <div className="media-decor" />
              </div>
            </div>

            <div className="services-list">
              <article className="service-item">
                <div className="service-body">
                  <h3>Certification</h3>
                  <p>Certifications help in demonstrating your commitment to superior professionalism, upholding industry standards, and continued learning.</p>
                </div>
                <button className="service-action">→</button>
              </article>

              <article className="service-item">
                <div className="service-body">
                  <h3>Testing</h3>
                  <p>Testing is critical to the success of any business. It ensures the reliability and safety of products, aids in regulatory compliance, and contributes to customer satisfaction.</p>
                </div>
                <button className="service-action">→</button>
              </article>

              <article className="service-item">
                <div className="service-body">
                  <h3>Training</h3>
                  <p>Training has a big impact on your organization's productivity and performance. We deliver practical, role-based training to improve skills and compliance.</p>
                </div>
                <button className="service-action">→</button>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="section certificates-section">
        <div className="container certificates-grid">
          <div className="cert-left">
            <h2>We Conduct Audits For
              <br />Management System
              <br />Certifications</h2>
            <a className="btn primary" href="/services">More Certifications</a>
          </div>

          <div className="cert-right">
            <div className="cert-card">
              <div className="cert-icon"> <img src="https://images.unsplash.com/photo-1591696205602-6d8a4b6b3b3d?w=200&q=80&auto=format&fit=crop" alt="icon" /> </div>
              <div className="cert-body">
                <h4>ISO 9001</h4>
                <p>ISO 9001 is a globally recognized standard for quality management.</p>
              </div>
            </div>

            <div className="cert-card">
              <div className="cert-icon"> <img src="https://images.unsplash.com/photo-1591696205602-6d8a4b6b3b3d?w=200&q=80&auto=format&fit=crop" alt="icon" /> </div>
              <div className="cert-body">
                <h4>ISO 14001</h4>
                <p>ISO 14001 is the internationally recognized standard for environmental management systems.</p>
              </div>
            </div>

            <div className="cert-card">
              <div className="cert-icon"> <img src="https://images.unsplash.com/photo-1591696205602-6d8a4b6b3b3d?w=200&q=80&auto=format&fit=crop" alt="icon" /> </div>
              <div className="cert-body">
                <h4>ISO 22000</h4>
                <p>ISO 22000 specifies requirements for a food safety management system where an organization needs to control food safety hazards.</p>
              </div>
            </div>

            <div className="cert-card">
              <div className="cert-icon"> <img src="https://images.unsplash.com/photo-1591696205602-6d8a4b6b3b3d?w=200&q=80&auto=format&fit=crop" alt="icon" /> </div>
              <div className="cert-body">
                <h4>ISO 45001</h4>
                <p>ISO 45001 provides a framework for managing occupational health and safety risks.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

    


      <section className="section belief-section">
  <div className="container">
    <h2 className="belief-title">
      We Believe In Competence, Credibility And<br />Competitiveness
    </h2>
    <div className="belief-collage">
      <div className="tile t1">
        <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=900&q=80&auto=format&fit=crop" alt="Team member" />
      </div>
      <div className="tile t2">
        <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=900&q=80&auto=format&fit=crop" alt="Team member" />
      </div>
      <div className="tile t3">
        <img src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=900&q=80&auto=format&fit=crop" alt="Team collaboration" />
      </div>
      <div className="tile t4">
        <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?w=900&q=80&auto=format&fit=crop" alt="Team member" />
      </div>
      <div className="tile t5">
        <img src="https://images.unsplash.com/photo-1517242021440-7b6a7f4bdcfd?w=900&q=80&auto=format&fit=crop" alt="Team member" />
      </div>
      <div className="tile t6">
        <img src="https://images.unsplash.com/photo-1556157382-97eda2d62296?w=900&q=80&auto=format&fit=crop" alt="Team member" />
      </div>
    </div>
  </div>
</section>

   

 <section className="section achievements-section">
  <div className="container">
    <div className="achievements-head">
      <span className="pill">WHAT WE ACHIEVED</span>
    </div>

    <div className="achievements-grid">
      <div className="achievement">
        <div className="circle">
          <div className="circle-content">
            <div className="ach-number">3K+</div>
            <div className="ach-label">Project<br/>Completed</div>
          </div>
        </div>
      </div>

      <div className="achievement">
        <div className="circle highlight">
          <div className="circle-content">
            <div className="ach-number">1K+</div>
            <div className="ach-label">Happy<br/>Customers</div>
          </div>
        </div>
      </div>

      <div className="achievement">
        <div className="circle">
          <div className="circle-content">
            <div className="ach-number">850</div>
            <div className="ach-label">Trainings<br/>Conducted</div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

      <section className="section alt">
        <div className="container">
          <h2 className="section-title">Industries We Serve</h2>
          <p className="muted industries-list">Manufacturing · Food & Beverage · Healthcare · Construction · Oil & Gas</p>
        </div>
      </section>


<section className="section contact-section">
        <div className="container contact-grid">
          <div className="contact-media">
            <div style={{padding: '8px 0'}}>
              <span className="pill">CONTACT US</span>
            </div>
            <h2 style={{fontSize: '2rem', marginTop: '18px'}}>Please Feel Free To Contact<br/>Our Experts</h2>
            <p className="muted" style={{marginTop:16, maxWidth:420}}>Our team is ready to answer your questions about certifications, testing and training — reach out and we’ll respond promptly.</p>
          </div>

          <div className="contact-form-wrap">
            <div style={{display:'flex', justifyContent:'flex-end'}}>
              <span className="pill">GET IN TOUCH</span>
            </div>
            <form className="contact-form" onSubmit={(e)=>e.preventDefault()}>
              <div className="form-row two">
                <input type="text" placeholder="Full Name" />
                <input type="email" placeholder="Email Address" />
              </div>

              <div className="form-row two">
                <input type="text" placeholder="Subject" />
                <select>
                  <option>Certification</option>
                  <option>Testing</option>
                  <option>Training</option>
                </select>
              </div>

              <div className="form-row">
                <textarea placeholder="Message" />
              </div>

              <div style={{marginTop:18}}>
                <button className="btn primary">Send</button>
              </div>
            </form>
          </div>
        </div>
      </section>
     
    </main>
  );
}