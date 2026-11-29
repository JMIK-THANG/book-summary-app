import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import "./PopularBooksSection.css";

const spreadAngles = [-3, 1, 4];
const restingStack = [
  { x: "33%", y: 12, rotate: -6 },
  { x: "0%", y: 0, rotate: 0 },
  { x: "-33%", y: 8, rotate: 8 },
];
const supportingStacks = [
  [0, 24, -22],
  [150, -52, -8],
  [22, -24, 0],
];

const cardTransition = { type: "tween", duration: 0.72, ease: [0.42, 0, 0.28, 1] };
const instant = { duration: 0 };

export const PopularBooksSection = ({ mostViewedBooks }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [candidateIndex, setCandidateIndex] = useState(null);
  const [pointerInRow, setPointerInRow] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(null);
  const reducedMotion = useReducedMotion();
  const previewMotion = new URLSearchParams(window.location.search).get("motion") === "on";
  const foregroundIndex = hoveredIndex ?? focusedIndex;
  const hasThreeCards = mostViewedBooks?.length === 3;
  const isStacked = hasThreeCards && foregroundIndex === null && !pointerInRow;
  const hoverStack = hasThreeCards && foregroundIndex !== null
    ? supportingStacks[foregroundIndex]
    : null;

  useEffect(() => {
    if (candidateIndex === null || candidateIndex === hoveredIndex) return;
    // Let the opening pose read before selecting a card under a stationary pointer.
    const delay = hoveredIndex === null ? 720 : 180;
    const timer = window.setTimeout(() => setHoveredIndex(candidateIndex), delay);
    return () => window.clearTimeout(timer);
  }, [candidateIndex, hoveredIndex]);

  const trackPointer = (event) => {
    if (event.pointerType === "touch") return;
    setPointerInRow(true);
    // Read the stationary links, which keep their bounds as each card face moves.
    const index = Array.from(event.currentTarget.children).findIndex((slot) => {
      const { left, right, top, bottom } = slot.getBoundingClientRect();
      return event.clientX >= left && event.clientX < right
        && event.clientY >= top && event.clientY < bottom;
    });
    setCandidateIndex(index === -1 ? null : index);
  };

  const resetPointer = () => {
    setPointerInRow(false);
    setCandidateIndex(null);
    setHoveredIndex(null);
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
          onPointerLeave={resetPointer}
          onPointerCancel={resetPointer}
          onBlur={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) setFocusedIndex(null);
          }}
        >
          {mostViewedBooks.map((book, index) => {
            const foreground = index === (isStacked ? 1 : foregroundIndex);
            const pose = isStacked
              ? restingStack[index]
              : {
                x: `${hoverStack?.[index] ?? 0}%`,
                y: foreground ? -4 : hoverStack ? (index % 2 ? 9 : -6) : 0,
                rotate: foreground ? 0 : spreadAngles[index],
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
                  animate={pose}
                  transition={reducedMotion && !previewMotion ? instant : cardTransition}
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
