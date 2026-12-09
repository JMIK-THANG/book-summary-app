import { Link, NavLink, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { editorialEntrance } from "../Home/editorialMotion";
import { BookOpen, Send } from "lucide-react";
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
            <div className="footer-brand-mark" aria-hidden="true"><BookOpen size={38} strokeWidth={1.5} /></div>
            <p className="footer-tagline">Big ideas from books, made simple.</p>
          </div>
          <nav className="footer-navigation" aria-labelledby="footer-explore-title">
            <h2 id="footer-explore-title">Explore</h2>
            <NavLink to="/" end onClick={scrollHomeToTop}>Home</NavLink>
            <NavLink to="/library">Library</NavLink>
            <NavLink to="/short-reads">Short Reads</NavLink>
            <NavLink to="/about">About</NavLink>
          </nav>
          <section className="footer-newsletter" aria-labelledby="footer-newsletter-title">
            <h2 id="footer-newsletter-title">Stay in Touch</h2>
            <p>Get new summaries and reading ideas in your inbox.</p>
            <div className="footer-newsletter-input">
              <input type="email" aria-label="Email address" placeholder="Enter your email" disabled />
              <button type="button" aria-label="Subscribe" disabled><Send size={23} aria-hidden="true" /></button>
            </div>
            <p className="footer-newsletter-status">Newsletter sign-up is currently unavailable.</p>
          </section>
        </div>
        <svg className="footer-waves" viewBox="0 0 1440 80" preserveAspectRatio="none" aria-hidden="true" focusable="false">
          <path d="M0 38C154 0 234 51 342 44S481 37 564 52 744 80 837 60 1021 18 1134 35 1306-22 1440 12V80H0Z" />
          <path d="M0 80C137 62 212 48 335 68S514 96 671 89 863 89 1000 65 1190 25 1320 46L1440 66V80Z" />
        </svg>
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
