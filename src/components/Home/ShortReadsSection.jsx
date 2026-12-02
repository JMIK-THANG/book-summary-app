import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

function ShortReadsCoverflow({ articles }) {
  const [selected, setSelected] = useState(0);
  const didSwipe = useRef(false);
  const reducedMotion = useReducedMotion();
  const count = articles.length;

  function step(direction) {
    setSelected((current) => (current + direction + count) % count);
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Recent Short Reads"
      onKeyDown={(event) => {
        if (count < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        step(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <motion.ul
        className="home-short-reads-list"
        onPointerDown={() => { didSwipe.current = false; }}
        onPanEnd={count > 1 ? (_, { offset }) => {
          if (Math.abs(offset.x) < 40 || Math.abs(offset.x) <= Math.abs(offset.y)) return;
          didSwipe.current = true;
          step(offset.x < 0 ? 1 : -1);
        } : undefined}
      >
        {articles.map(({ id, title, author, content }, index) => {
          const distance = (index - selected + count) % count;
          const direction = distance === 2 ? -1 : distance;
          const active = direction === 0;

          return (
            <motion.li
              key={id}
              initial={false}
              animate={{
                x: `${direction * 49}%`,
                rotateY: reducedMotion ? 0 : direction * -28,
                scale: active ? 1 : .88,
              }}
              transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 160, damping: 24 }}
              style={{ zIndex: active ? 2 : 1 }}
              aria-current={active ? "true" : undefined}
            >
              <Link
                to={`/short-reads/${id}`}
                className="home-short-read-link"
                tabIndex={active ? undefined : -1}
                aria-label={active ? `Read article: ${title}` : `Show article: ${title}`}
                onClick={(event) => {
                  if (!didSwipe.current && active) return;
                  event.preventDefault();
                  if (!didSwipe.current) setSelected(index);
                  didSwipe.current = false;
                }}
              >
                <h3>{title}</h3>
                {author && <p className="home-short-read-author">By {author}</p>}
                {content && <p className="home-short-read-excerpt">{content}</p>}
                <span className="home-short-read-action">
                  Read Article <ArrowRight size={18} aria-hidden="true" />
                </span>
              </Link>
            </motion.li>
          );
        })}
      </motion.ul>
      {count > 1 && (
        <div className="home-short-reads-controls">
          <button type="button" aria-label="Previous article" onClick={() => step(-1)}>
            <ArrowLeft size={20} aria-hidden="true" />
          </button>
          <span aria-live="polite" aria-atomic="true">{selected + 1} / {count}</span>
          <button type="button" aria-label="Next article" onClick={() => step(1)}>
            <ArrowRight size={20} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

export function ShortReadsSection({ shortReads = [], isLoading, error }) {
  const articles = shortReads.slice(0, 3);

  return (
    <section className="home-short-reads" aria-labelledby="home-short-reads-title">
      <div className="section-container">
        <div className="section-heading-row">
          <div>
            <h2 id="home-short-reads-title">Short Reads</h2>
            <p>A quiet place for brief thoughts, reflections, and encouragement.</p>
          </div>
          <Link to="/short-reads" className="text-link">View all Short Reads <span aria-hidden="true">→</span></Link>
        </div>
        {isLoading ? <p role="status">Loading Short Reads…</p>
          : error ? <p role="status">{error}</p>
            : !articles.length ? <p>No Short Reads have been published yet.</p>
              : <ShortReadsCoverflow key={articles.map(({ id }) => id).join(":")} articles={articles} />}
      </div>
    </section>
  );
}
