import emailjs from "emailjs-com";

export default function Contact() {

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "YOUR_SERVICE_ID",
      "YOUR_TEMPLATE_ID",
      e.target,
      "YOUR_PUBLIC_KEY"
    ).then(() => {
      alert("Message sent successfully");
      e.target.reset();
    }).catch(() => {
      alert("Failed to send message. Please try again later.");
    });
  };

  return (
    <>
      <section className="page-hero">
        <div className="page-hero-inner container">
          <h1>Contact Us</h1>
          <div className="breadcrumb">Home &nbsp; › &nbsp; Contact Us</div>
          <hr />
        </div>
      </section>

      <section className="section contact-section">
      <div className="container contact-grid">
        <div className="contact-media">
          <img
            className="contact-image"
            src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=900&q=80&auto=format&fit=crop"
            alt="team"
          />
        </div>

        <div className="contact-form-wrap">
          <span className="pill">LET'S TALK</span>
          <h2 className="contact-title">Get In Touch</h2>
          <form onSubmit={sendEmail} className="contact-form">
            <div className="form-row">
              <input name="name" placeholder="Full Name" required />
            </div>

            <div className="form-row two">
              <input name="email" type="email" placeholder="Email Address" required />
              <select name="subject" defaultValue="Certificate">
                <option>Certificate</option>
                <option>Inspection</option>
                <option>Audit</option>
                <option>Other</option>
              </select>
            </div>

            <div className="form-row">
              <textarea name="message" placeholder="Message" required />
            </div>

            <div className="form-row">
              <button type="submit" className="btn primary large">Send Message</button>
            </div>
          </form>

          {/* <div className="contact-details">
            <h4>Head Office</h4>
            <p>123 Compliance Street, City, Country</p>
            <p>Phone: +91 00000 00000</p>
            <p>Email: info@rapidtraceglobal.com</p>
          </div> */}
        </div>
      </div>
    </section>
    </>
  );
}