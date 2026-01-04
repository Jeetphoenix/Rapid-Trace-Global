export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="col">
          <h4>Rapid Trace Global</h4>
          <p>Professional certification, inspection and compliance services worldwide.</p>
        </div>

        <div className="col">
          <h4>Quick Links</h4>
          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/services">Services</a></li>
            <li><a href="/industries">Industries</a></li>
            <li><a href="/about">About</a></li>
          </ul>
        </div>

        <div className="col">
          <h4>Contact</h4>
          <p>Phone: +91 9892444302</p>
          <p>Email: info@rapidtraceglobal.com</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 Rapid Trace Global. All Rights Reserved.</p>
      </div>
    </footer>
  );
}