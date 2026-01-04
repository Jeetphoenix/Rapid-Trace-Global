import React, { useState } from "react";

export default function About() {
  const [active, setActive] = useState(0);

  const items = [
    {
      title: "Commitment To Excellence",
      content:
        "Excellence is at the core of everything we do. Whether it's through our certification services, third-party inspections, vendor audits, or product testing, we adhere to the highest standards of professionalism and accuracy. Our commitment to excellence ensures that you receive reliable, precise, and trustworthy results every time.",
    },
    {
      title: "Client–Focused Service",
      content:
        "We prioritise our clients' needs and tailor our services to provide practical, timely solutions. Our consultants work closely with your team to understand operations and deliver measurable improvements.",
    },
    {
      title: "Global Reach, Local Expertise",
      content:
        "With a global network and local knowledge, we support organisations across regions while applying local regulatory understanding and context to each engagement.",
    },
    {
      title: "Sustainability And Responsibility",
      content:
        "We encourage sustainable practices and corporate responsibility through assessment, guidance, and certification that align with environmental and social governance goals.",
    },
  ];

  return (
    <>
      <section className="section about-section">
        <div className="container about-grid">
          <div className="about-left">
            <span className="pill">ABOUT US</span>
            <h2>UNICERT is one of the leading service provider of management system certifications</h2>

            <p>
              UNICERT is one of the leading service provider of management system
              certifications, product certification, trainings, third party audit &amp; inspection services
              since 2010.
            </p>

            <p>
              At Unicert, we believe that excellence is not just a goal but a
              continuous journey. As a leading provider of certification,
              compliance, and sustainability services, we are committed to
              helping businesses of all sizes and industries achieve and
              maintain the highest standards of quality and operational
              efficiency.
            </p>

            <a className="btn primary" href="/about">Read More</a>
          </div>

          <div className="about-right">
            <div className="image-stack">
              <img
                className="img img-top"
                src="https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?w=900&q=80&auto=format&fit=crop"
                alt="team meeting"
              />

              <img
                className="img img-bottom"
                src="https://images.unsplash.com/photo-1557800636-894a64c1696f?w=900&q=80&auto=format&fit=crop"
                alt="office collaboration"
              />

              <div className="since-badge">Since<br/>2010</div>
            </div>
          </div>
        </div>
      </section>
      
      <section className="section mission-section">
        <div className="container mission-grid">
          <div className="mission-left">
            <img
              className="mission-image"
              src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&q=80&auto=format&fit=crop"
              alt="mission"
            />
          </div>

          <div className="mission-right">
            <span className="pill">OUR MISSION</span>
            <p>
              Our mission extends beyond certification; we aim to be a trusted partner throughout our clients' journey, offering guidance, support, and expertise to help them navigate the complexities of standards and achieve meaningful results. By fostering collaboration, knowledge-sharing, and innovation, we empower organizations to drive positive change and create value for their stakeholders.
            </p>

            <p>
              We believe in building lasting relationships with our clients, understanding their unique challenges, and tailoring our services to meet their specific needs. Our dedicated team of experts is committed to continuous learning and staying ahead of industry trends to provide cutting-edge solutions. We are passionate about helping organizations optimize their processes, enhance their performance, and achieve sustainable growth.
            </p>
          </div>
        </div>
      </section>

      {/* <section className="section vision-section">
        <div className="container vision-grid">
          <div className="vision-left">
            <span className="pill">OUR VISION</span>
            <p>
              At the heart of our vision is a commitment to fostering a culture of quality, innovation, and sustainability. We strive to be the trusted partner of choice for organizations seeking certifications, offering comprehensive, tailored solutions that not only meet their immediate needs but also drive long-term value and impact.
            </p>

            <p>
              Our dedication to excellence ensures that we remain at the forefront of industry standards, continuously adapting and evolving to meet the changing demands of the global market. By leveraging cutting-edge technologies and best practices, we provide our clients with unparalleled insights and guidance, enabling them to achieve and maintain the highest levels of compliance and operational efficiency.
            </p>
          </div>

          <div className="vision-right">
            <img
              className="vision-image"
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80&auto=format&fit=crop"
              alt="team vision"
            />
          </div>
        </div>
      </section> */}

      <section className="section about-accordion">
        <div className="container">
          <div className="pill pill-center">CORE OF EVERYTHING</div>
          <div className="about-accordion-grid">
            <div className="accordion-left">
              <img
                className="acc-image"
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1000&q=80&auto=format&fit=crop"
                alt="professional"
              />
            </div>

            <div className="accordion-right">
              {items.map((it, idx) => (
                <div key={it.title} className="acc-item">
                  <button
                    className={"acc-header " + (active === idx ? "active" : "")}
                    onClick={() => setActive(active === idx ? -1 : idx)}
                  >
                    <div className="acc-index">{String(idx + 1).padStart(2, "0")}</div>
                    <div className="acc-title">{it.title}</div>
                    <div className="acc-toggle">{active === idx ? "−" : "+"}</div>
                  </button>

                  {active === idx && (
                    <div className="acc-content">
                      <p>{it.content}</p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

            <section className="section vision-section">
        <div className="container vision-grid">
          <div className="vision-left">
            <span className="pill">OUR VISION</span>
            <p>
              At the heart of our vision is a commitment to fostering a culture of quality, innovation, and sustainability. We strive to be the trusted partner of choice for organizations seeking certifications, offering comprehensive, tailored solutions that not only meet their immediate needs but also drive long-term value and impact.
            </p>

            <p>
              Our dedication to excellence ensures that we remain at the forefront of industry standards, continuously adapting and evolving to meet the changing demands of the global market. By leveraging cutting-edge technologies and best practices, we provide our clients with unparalleled insights and guidance, enabling them to achieve and maintain the highest levels of compliance and operational efficiency.
            </p>
          </div>

          <div className="vision-right">
            <img
              className="vision-image"
              src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200&q=80&auto=format&fit=crop"
              alt="team vision"
            />
          </div>
        </div>
      </section>
      
      <section className="section values-section">
        <div className="container values-grid">
          <div className="value" data-number="01">
            <h3>Integrity</h3>
            <p>
              For us integrity is paramount. It's the cornerstone of our operations, ensuring that our certification processes are fair, transparent, and unbiased. We recognize that integrity goes beyond mere compliance with regulations and standards; it is a mindset, a culture that permeates throughout our organization. It requires unwavering commitment to uphold the highest ethical standards, even in the face of challenges or pressures.
            </p>
          </div>

          <div className="value" data-number="02">
            <h3>Confidentiality</h3>
            <p>
              We prioritize the protection of sensitive information shared during certification processes, safeguarding our clients' proprietary data and trade secrets. Our stringent confidentiality measures ensure that all information obtained remains secure and is disclosed only to authorized parties involved in the certification process. By upholding strict confidentiality standards, we build trust with our clients and demonstrate our commitment to professionalism and integrity in every aspect of our operations.
            </p>
          </div>

          <div className="value" data-number="03">
            <h3>Sustainability</h3>
            <p>
              We're dedicated to promoting sustainable practices across industries by integrating environmental, social, and economic considerations into our certification processes. Through our assessments and guidance, we help organizations enhance their sustainability performance, reduce their environmental footprint, and foster responsible business practices. By prioritizing sustainability in everything we do, we contribute to building a more resilient and equitable future for generations to come.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}









