import { Link, NavLink } from "react-router-dom";
import bookStack from "../../assets/footer-book-stack.jpg";
import "./Footer.css";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollHomeToTop = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? "instant" : "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-main">
        <div className="footer-container footer-intro">
          <Link to="/" className="footer-logo" onClick={scrollHomeToTop} aria-label="1989 home">
            19<span>89</span>
          </Link>
          <nav className="footer-navigation" aria-label="Footer navigation">
            <NavLink to="/" end onClick={scrollHomeToTop}>Home</NavLink>
            <NavLink to="/library">Library</NavLink>
            <NavLink to="/short-reads">Short Reads</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>
        </div>
        <div className="footer-feature">
          <img className="footer-photo" src={bookStack} alt="" width="1000" height="667" loading="lazy" />
          <div className="footer-container footer-feature-content">
            <p className="footer-tagline">Big ideas from books, made simple.</p>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <div className="footer-container footer-bottom-content">
          <p>© {currentYear} 1989. All rights reserved.</p>
          <p>
            Built by{" "}
            <a href="https://portfolio-website-sx94.onrender.com/" target="_blank" rel="noopener noreferrer">
              Jmik Thang
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
