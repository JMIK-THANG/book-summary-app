import { Link } from "react-router-dom";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import heroPhoto from "../../assets/hero-background.png";
import "./HeroSection.css";

export const HeroSection = ({ navigation }) => {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const smoothProgress = useSpring(scrollYProgress, { stiffness: 220, damping: 30, mass: 0.9 });
  const photoY = useTransform(smoothProgress, [0, 1], [0, 64]);
  const captionOpacity = useTransform(smoothProgress, [0, 0.22, 0.72], [1, 1, 0]);

  return (
    <div className="home-masthead">
      {navigation}
      <section ref={heroRef} className="hero" aria-labelledby="home-hero-title">
        <div className="hero-parallax" aria-hidden="true">
          <motion.div className="hero-parallax-photo" style={{ y: photoY }} />
        </div>
        <motion.div className="hero-content" style={{ "--hero-caption-opacity": captionOpacity }}>
          <h1 id="home-hero-title">Explore Book Summaries</h1>
          <p className="hero-subtitle">
            <span lang="en">Read the key ideas from books worth knowing, in just a few minutes.</span>
            <span lang="cfm">Cabu tha pawl ih a thupi bik mi pawl kha minit malte sungah na siar thei.</span>
          </p>

          <Link to="/library" className="primary-button hero-explore">Explore Books <span aria-hidden="true">→</span></Link>
        </motion.div>
        <img className="hero-mobile-photo" src={heroPhoto} width="1774" height="887" alt="" />
        <svg className="hero-shelf-curve" viewBox="0 0 1440 50" preserveAspectRatio="none" aria-hidden="true">
          <path d="M0 42C220 52 380 9 620 6C855 3 1070 50 1440 35V50H0Z" />
        </svg>
      </section>
    </div>
  );
};
