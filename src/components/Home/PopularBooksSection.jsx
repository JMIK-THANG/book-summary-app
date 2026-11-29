import { useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import "./PopularBooksSection.css";

const restingAngles = [-3, 1, 4];
// Offsets keep the two supporting cards together while leaving the active card readable.
const stackedPositions = [
  [0, 24, -22],
  [150, -52, -8],
  [22, -24, 0],
];

// Elastic-out with amplitude 1 and period 0.75, matching the reference timing.
function elasticOut(progress) {
  if (progress === 0 || progress === 1) return progress;
  return 1 - 2 ** (-10 * progress) * Math.cos((2 * Math.PI * progress) / 0.75);
}

const elasticTransition = { type: "tween", duration: 0.85, ease: elasticOut };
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
            const offsets = mostViewedBooks.length === 3 && foregroundIndex !== null
              ? stackedPositions[foregroundIndex]
              : null;
            const supporting = offsets && !foreground;
            const pose = {
              x: `${offsets?.[index] ?? 0}%`,
              y: foreground ? -4 : supporting ? (index % 2 ? 9 : -6) : 0,
              rotate: foreground ? 0 : supporting ? restingAngles[index] * 1.4 : restingAngles[index],
              scale: foreground ? 1.025 : 1,
            };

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
                  animate={reducedMotion ? { x: "0%", y: 0, rotate: 0, scale: 1 } : pose}
                  transition={reducedMotion ? instant : elasticTransition}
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
