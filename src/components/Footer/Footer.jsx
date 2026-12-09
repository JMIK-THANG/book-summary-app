import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { editorialEntrance } from "../Home/editorialMotion";
import bookStack from "../../assets/footer-book-stack.jpg";
import "./Footer.css";

const Footer = ({ booksLoading }) => {
  const { pathname } = useLocation();
  const reducedMotion = useReducedMotion();
  const animateFooter = pathname === "/" && !reducedMotion && !booksLoading;
  const currentYear = new Date().getFullYear();

  const scrollHomeToTop = () => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, left: 0, behavior: reducedMotion ? "instant" : "smooth" });
  };

  return (
    <motion.footer key={animateFooter} className="footer" {...editorialEntrance(!animateFooter, 0, 28)}>
      <div className="footer-main">
        <div className="footer-container footer-intro">
          <div className="footer-brand">
            <Link to="/" className="footer-logo" onClick={scrollHomeToTop} aria-label="1989 home">
              19<span>89</span>
            </Link>
            <p className="footer-tagline">Big ideas from books, made simple.</p>
          </div>
          <nav className="footer-navigation" aria-label="Footer navigation">
            <NavLink to="/" end onClick={scrollHomeToTop}>Home</NavLink>
            <NavLink to="/library">Library</NavLink>
            <NavLink to="/short-reads">Short Reads</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>
          <img className="footer-photo" src={bookStack} alt="" width="1000" height="667" loading="lazy" />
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
    </motion.footer>
  );
};

export default Footer;
