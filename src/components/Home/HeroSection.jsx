import { Link } from "react-router-dom";
import "./HeroSection.css";

export const HeroSection = ({ navigation }) => {
  return (
    <div className="home-masthead">
      {navigation}
      <section className="hero" aria-labelledby="home-hero-title">
        <div className="hero-content">
          <h1 id="home-hero-title">Explore Book Summaries</h1>
          <p>Discover meaningful ideas, expand your knowledge and grow — one book at a time.</p>

          <Link to="/library" className="primary-button hero-explore">Explore Books <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  );
};
