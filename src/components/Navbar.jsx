import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <Link to="/" className="logo">
            <span className="logo-mark">RT</span>
            <span className="logo-text">Rapid Trace Global</span>
          </Link>
        </div>

        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>

          <div className="nav-item dropdown">
            <Link to="/services" className="drop-toggle">Training</Link>
            <div className="dropdown-menu">
              <Link to="/training/awareness">Awareness</Link>
              <Link to="/training/internal-auditor">Internal Auditor Training</Link>
              <Link to="/training/lead-auditor">Lead Auditor Training</Link>
            </div>
          </div>

          {/* <Link to="/industries">Industries</Link> */}
          <Link to="/contact">Contact</Link>
        </nav>

        <div className="nav-cta">
          <Link to="/contact" className="btn primary">Get Started</Link>
        </div>
      </div>
    </header>
  );
}