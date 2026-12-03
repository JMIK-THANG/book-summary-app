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
const shelfTransition = { type: "tween", duration: 0.5, ease: "easeInOut" };
const instant = { duration: 0 };
const shelfQuery = "(max-width: 850px)";

export const PopularBooksSection = ({ mostViewedBooks }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [candidateIndex, setCandidateIndex] = useState(null);
  const [pointerInRow, setPointerInRow] = useState(false);
  const [focusedIndex, setFocusedIndex] = useState(null);
  const [isShelf, setIsShelf] = useState(() => window.matchMedia(shelfQuery).matches);
  const reducedMotion = useReducedMotion();
  const previewMotion = new URLSearchParams(window.location.search).get("motion") === "on";
  const shouldAnimate = !reducedMotion || previewMotion;
  const foregroundIndex = hoveredIndex ?? focusedIndex;
  const hasThreeCards = mostViewedBooks?.length === 3;
  const isStacked = hasThreeCards && foregroundIndex === null && !pointerInRow;
  const hoverStack = hasThreeCards && foregroundIndex !== null
    ? supportingStacks[foregroundIndex]
    : null;

  useEffect(() => {
    const media = window.matchMedia(shelfQuery);
    const update = () => setIsShelf(media.matches);
    media.addEventListener("change", update);
    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (isShelf || candidateIndex === null || candidateIndex === hoveredIndex) return;
    // Let the opening pose read before selecting a card under a stationary pointer.
    const delay = hoveredIndex === null ? 720 : 180;
    const timer = window.setTimeout(() => setHoveredIndex(candidateIndex), delay);
    return () => window.clearTimeout(timer);
  }, [candidateIndex, hoveredIndex, isShelf]);

  const trackPointer = (event) => {
    if (isShelf || event.pointerType === "touch") return;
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
          <h2 id="most-read-title" className="home-section-title">Most <span>Read</span></h2>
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
            const shelfActive = !shouldAnimate || activeIndex === index;
            const pose = isStacked
              ? restingStack[index]
              : {
                x: `${hoverStack?.[index] ?? 0}%`,
                y: foreground ? -4 : hoverStack ? (index % 2 ? 9 : -6) : 0,
                rotate: foreground ? 0 : spreadAngles[index],
              };

            return (
              <Link
                to={`/books/${book.id}`}
                key={book.id}
                className="popular-book-row"
                data-foreground={foreground}
                onFocus={(event) => {
                  setFocusedIndex(event.currentTarget.matches(":focus-visible") ? index : null);
                }}
              >
                <motion.div
                  className="popular-card-face"
                  initial={false}
                  animate={isShelf ? {
                    x: "0%",
                    y: 0,
                    rotate: shelfActive ? 0 : index % 2 ? -2 : 2,
                    scale: shelfActive ? 1 : 0.96,
                  } : { ...pose, scale: 1 }}
                  transition={shouldAnimate ? (isShelf ? shelfTransition : cardTransition) : instant}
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
