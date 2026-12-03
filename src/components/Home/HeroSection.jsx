import { Link } from "react-router-dom";
import heroPhoto from "../../assets/hero-background.png";
import "./HeroSection.css";

export const HeroSection = ({ navigation }) => {
  return (
    <div className="home-masthead">
      {navigation}
      <section className="hero" aria-labelledby="home-hero-title">
        <div className="hero-content">
          <h1 id="home-hero-title">Explore Book Summaries</h1>
          <p>Read the key ideas from books worth knowing, in just a few minutes.</p>

          <Link to="/library" className="primary-button hero-explore">Explore Books <span aria-hidden="true">→</span></Link>
        </div>
        <img className="hero-mobile-photo" src={heroPhoto} width="1774" height="887" alt="" />
        <svg className="hero-shelf-curve" viewBox="0 0 1440 50" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 42C220 52 380 9 620 6C855 3 1070 50 1440 35V50H0Z" />
        </svg>
      </section>
    </div>
  );
};
