import { Link } from "react-router-dom";
import { ArrowRight, BookOpen } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { categories } from "../../data/categories";
import { editorialArrowMotion, editorialCardMotion, editorialEntrance } from "./editorialMotion";

const MotionLink = motion.create(Link);
const categoryLinks = [
  ...categories.map(({ name, value, icon }) => ({
    name, icon, to: `/library?category=${encodeURIComponent(value)}`,
  })),
  { name: "All Books", icon: BookOpen, to: "/library" },
];

export default function CategorySection() {
  const reducedMotion = useReducedMotion();
  return (
    <section className="home-categories" aria-labelledby="home-categories-title">
      <div className="section-container">
        <div className="section-heading-row">
          <h2 id="home-categories-title" className="home-section-title">Browse by <span>Category</span></h2>
        </div>
        <ul className="home-categories-list">
          {categoryLinks.map(({ name, to, icon: Icon }, index) => (
            <motion.li key={to} {...editorialEntrance(index, reducedMotion)}>
              <MotionLink to={to} variants={editorialCardMotion}>
                <Icon size={30} strokeWidth={1.75} aria-hidden="true" />
                <span>{name}</span>
                <motion.span className="home-category-arrow" variants={editorialArrowMotion} aria-hidden="true"><ArrowRight size={20} strokeWidth={1.75} /></motion.span>
              </MotionLink>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
