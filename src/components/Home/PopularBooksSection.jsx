import { useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight, BookOpen } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { Link } from "react-router-dom";
import "./PopularBooksSection.css";

export function PopularBooksSection({ mostViewedBooks = [] }) {
  const trackRef = useRef(null);
  const reducedMotion = useReducedMotion();
  const count = mostViewedBooks.length;
  const [edges, setEdges] = useState({ start: true, end: true });

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    function update() {
      const start = track.scrollLeft <= 1;
      const end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 1;
      setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end });
    }

    const observer = new ResizeObserver(update);
    observer.observe(track);
    track.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      track.removeEventListener("scroll", update);
    };
  }, [count]);

  function move(direction) {
    const track = trackRef.current;
    const [first, second] = track.children;
    if (!second) return;
    track.scrollBy({
      left: direction * (second.offsetLeft - first.offsetLeft),
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }

  if (!count) return null;

  return (
    <section className="popular-section" aria-labelledby="most-read-title">
      <div className="section-container">
        <div className="popular-heading">
          <div>
            <h2 id="most-read-title" className="home-section-title">Most <span>Read</span></h2>
            <p>Readers’ favorite articles.</p>
          </div>
          <div className="latest-books-controls">
            <button type="button" aria-label="Previous Most Read article" aria-controls="most-read-track"
              disabled={edges.start} onClick={() => move(-1)}>
              <ArrowLeft size={20} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next Most Read article" aria-controls="most-read-track"
              disabled={edges.end} onClick={() => move(1)}>
              <ArrowRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <ul id="most-read-track" className="popular-list" ref={trackRef} data-lenis-prevent>
          {mostViewedBooks.map((book) => (
            <li key={book.id}>
              <Link to={`/books/${book.id}`} className="popular-book-row">
                <div className="popular-book-image" aria-hidden="true">
                  {book.image ? <img src={book.image} alt="" loading="lazy" /> : <BookOpen />}
                </div>
                <div className="popular-book-copy">
                  <h3>{book.title}</h3>
                  {book.author && <p>By {String(book.author).replace(/^by\s+/i, "")}</p>}
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
