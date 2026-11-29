import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import "./PopularBooksSection.css";

const cardPoses = [
  { spread: -3, stack: { x: "36%", y: 4, rotate: -6 } },
  { spread: 1, stack: { x: "0%", y: 16, rotate: 3 } },
  { spread: 4, stack: { x: "-36%", y: -5, rotate: 8 } },
];
const spring = { type: "spring", stiffness: 95, damping: 19, mass: 1 };
const instant = { duration: 0 };

export const PopularBooksSection = ({ mostViewedBooks }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [focusedIndex, setFocusedIndex] = useState(null);
  const reducedMotion = useReducedMotion();
  const foregroundIndex = hoveredIndex ?? focusedIndex;

  const trackPointer = (event) => {
    if (event.pointerType === "touch") return;
    const { left, width } = event.currentTarget.getBoundingClientRect();
    const column = Math.floor(((event.clientX - left) / width) * mostViewedBooks.length);
    setHoveredIndex(Math.max(0, Math.min(column, mostViewedBooks.length - 1)));
  };

  const updateActiveCard = (event) => {
    const list = event.currentTarget;
    const first = list.firstElementChild;
    if (!first || list.scrollWidth <= list.clientWidth) return;

    const cards = Array.from(list.children);
    if (list.scrollWidth - list.clientWidth - list.scrollLeft <= 1) {
      setActiveIndex(cards.length - 1);
      return;
    }

    const nearest = cards.reduce((best, card, index) => {
      const distance = Math.abs(card.offsetLeft - first.offsetLeft - list.scrollLeft);
      return distance < best.distance ? { index, distance } : best;
    }, { index: 0, distance: Infinity });
    setActiveIndex(nearest.index);
  };

  if (!mostViewedBooks || mostViewedBooks.length === 0) {
    return null;
  }
  return (
    <section className="popular-section" aria-labelledby="most-read-title">
      <div className="section-container">
        <div className="popular-heading">
          <h2 id="most-read-title">Most Read</h2>
        </div>

        <div
          className="popular-list"
          onScroll={updateActiveCard}
          onPointerEnter={trackPointer}
          onPointerMove={trackPointer}
          onPointerLeave={() => setHoveredIndex(null)}
          onPointerCancel={() => setHoveredIndex(null)}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocusedIndex(null);
          }}
        >
          {mostViewedBooks.map((book, index) => {
            const foreground = index === foregroundIndex;
            const { spread, stack } = cardPoses[index];
            const pose = foregroundIndex === null
              ? { x: "0%", y: 0, rotate: spread }
              : { ...stack, ...(foreground && { y: -14, rotate: 0 }) };

            return (
              <Link
                to={`/library/${book.id}`}
                key={book.id}
                className="popular-book-row"
                data-in-view={activeIndex === index}
                data-foreground={foreground}
                onFocus={(event) => {
                  setFocusedIndex(event.currentTarget.matches(":focus-visible") ? index : null);
                }}
              >
                <motion.div
                  className="popular-card-face"
                  initial={false}
                  animate={pose}
                  transition={reducedMotion ? instant : spring}
                >
                  <div className="popular-row-information">
                    <h3>{book.title}</h3>
                    {book.summary && <p className="popular-excerpt">{book.summary}</p>}
                  </div>
                  {book.author && (
                    <p className="popular-author">By {String(book.author).replace(/^by\s+/i, "")}</p>
                  )}
                </motion.div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
