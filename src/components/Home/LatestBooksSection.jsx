import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { editorialEntrance } from "./editorialMotion";
import { Link } from "react-router-dom";
import { getCoverColor } from "./coverColor";
import "./LatestBooksSection.css";

function ShelfBook({ book, index, reducedMotion }) {
  const [coverColor, setCoverColor] = useState(null);
  useEffect(() => {
    if (!book.image) return;
    let current = true;
    getCoverColor(book.image).then((color) => {
      if (current) setCoverColor(color);
    });
    return () => { current = false; };
  }, [book.image]);

  return (
    <motion.li className="latest-book-slot" {...editorialEntrance(reducedMotion, index * 0.04)}>
      <Link to={`/books/${book.id}`} className="latest-book-card" aria-label={book.title || "View book details"}
        style={{ "--book-color": coverColor ?? undefined }}
      >
        <div className="latest-book-volume" aria-hidden="true">
          <div className="latest-book-cover">
            {book.image ? <img src={book.image} alt="" loading="lazy" /> : <BookOpen size={38} />}
          </div>
        </div>
        <span className="latest-book-action" aria-hidden="true">Read summary</span>
      </Link>
    </motion.li>
  );
}

export const LatestBooksSection = ({ latestBooks }) => {
  const shelfRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const count = latestBooks?.length ?? 0;
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const shelf = shelfRef.current;
    if (!shelf) return;
    const update = () => {
      const start = shelf.scrollLeft <= 1;
      const end = shelf.scrollLeft >= shelf.scrollWidth - shelf.clientWidth - 1;
      setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
    };
    const sizes = new ResizeObserver(update);
    sizes.observe(shelf);
    shelf.addEventListener("scroll", update, { passive: true });
    return () => {
      sizes.disconnect();
      shelf.removeEventListener("scroll", update);
    };
  }, [count]);

  function moveShelf(direction) {
    const shelf = shelfRef.current;
    const [first, second] = shelf.children;
    if (!second) return;
    shelf.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft),
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  if (!count) return null;

  return (
    <section className="latest-books-section" aria-labelledby="latest-books-title">
      <div className="section-container">
        <div className="section-heading-row">
          <h2 id="latest-books-title" className="home-section-title">Freshly <span>Summarized</span></h2>
          {(!edges.start || !edges.end) && (
            <div className="latest-books-controls">
              <button type="button" aria-label="Previous book" aria-controls="latest-books-shelf"
                disabled={edges.start} onClick={() => moveShelf(-1)}>
                <ArrowLeft size={20} aria-hidden="true" />
              </button>
              <button type="button" aria-label="Next book" aria-controls="latest-books-shelf"
                disabled={edges.end} onClick={() => moveShelf(1)}>
                <ArrowRight size={20} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <ul className="latest-books-grid" id="latest-books-shelf" ref={shelfRef} data-lenis-prevent>
          {latestBooks.map((book, index) => (
            <ShelfBook key={book.id + ":" + book.image} book={book} index={index} reducedMotion={reducedMotion} />
          ))}
        </ul>

        <Link to="/library" className="primary-button latest-books-view-all">
          View all books <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
};
