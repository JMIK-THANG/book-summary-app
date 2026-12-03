import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "motion/react";
import "./ShortReadsSection.css";

const turnTransition = { duration: .72, ease: [.42, 0, .58, 1] };

const paperMotion = {
  enter: (direction) => ({ rotateY: direction < 0 ? -95 : 0, zIndex: direction < 0 ? 2 : 1 }),
  settled: (direction) => ({ rotateY: 0, zIndex: direction < 0 ? 2 : 1 }),
  exit: (direction) => ({
    rotateY: direction > 0 ? -95 : [0, 0],
    zIndex: direction > 0 ? 3 : 1,
    transition: {
      rotateY: turnTransition,
      zIndex: { duration: 0 },
    },
  }),
};

function ArticleSheet({ article, direction, reducedMotion }) {
  const present = useIsPresent();
  const text = String(article.content ?? "").trim().replace(/\s+/g, " ");
  const excerpt = text.length > 225 ? `${text.slice(0, 225).replace(/\s+\S*$/, "")}…` : text;

  return (
    <motion.article
      className="home-short-read-sheet"
      inert={!present}
      variants={paperMotion}
      custom={direction}
      initial={reducedMotion ? false : "enter"}
      animate="settled"
      exit={reducedMotion ? undefined : "exit"}
      transition={reducedMotion
        ? { duration: 0 }
        : { rotateY: turnTransition, zIndex: { duration: 0 } }}
    >
      <h3>{article.title}</h3>
      {article.author && <p className="home-short-read-author">By {article.author}</p>}
      {excerpt && <p className="home-short-read-excerpt">{excerpt}</p>}
      <Link to={`/short-reads/${article.id}`} className="home-short-read-action">
        Read Article <ArrowRight size={19} aria-hidden="true" />
      </Link>
    </motion.article>
  );
}

function ShortReadsCarousel({ articles }) {
  const [{ index, direction }, setSlide] = useState({ index: 0, direction: 1 });
  const didSwipe = useRef(false);
  const reducedMotion = useReducedMotion();
  const count = articles.length;

  function step(delta) {
    setSlide((current) => {
      const next = current.index + delta;
      return next < 0 || next >= count ? current : { index: next, direction: delta };
    });
  }

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label="Recent Short Reads"
      tabIndex={count > 1 ? 0 : undefined}
      onKeyDown={(event) => {
        if (count < 2 || !["ArrowLeft", "ArrowRight"].includes(event.key)) return;
        event.preventDefault();
        if (event.target.closest("a")) event.currentTarget.focus({ preventScroll: true });
        step(event.key === "ArrowLeft" ? -1 : 1);
      }}
    >
      <motion.div
        className="home-short-reads-stack"
        onPointerDown={() => { didSwipe.current = false; }}
        onPanEnd={count > 1 ? (_, { offset }) => {
          if (Math.abs(offset.x) < 40 || Math.abs(offset.x) <= Math.abs(offset.y)) return;
          didSwipe.current = true;
          step(offset.x < 0 ? 1 : -1);
        } : undefined}
        onClickCapture={(event) => {
          if (!didSwipe.current || event.detail === 0) return;
          event.preventDefault();
          didSwipe.current = false;
        }}
      >
        <AnimatePresence initial={false} custom={direction}>
          <ArticleSheet key={articles[index].id} article={articles[index]} direction={direction} reducedMotion={reducedMotion} />
        </AnimatePresence>
      </motion.div>
      <div className="home-short-reads-controls">
        <button type="button" aria-label="Previous article" disabled={index === 0} onClick={() => step(-1)}>
          <ArrowLeft size={20} aria-hidden="true" />
        </button>
        <span aria-live="polite" aria-atomic="true">{index + 1} / {count}</span>
        <button type="button" aria-label="Next article" disabled={index === count - 1} onClick={() => step(1)}>
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export function ShortReadsSection({ shortReads = [], isLoading, error }) {
  const articles = shortReads.slice(0, 5);

  return (
    <section className="home-short-reads" aria-labelledby="home-short-reads-title">
      <div className="section-container">
        <div className="section-heading-row">
          <div>
            <h2 id="home-short-reads-title" className="home-section-title">Short <span>Reads</span></h2>
            <p>A quiet place for brief thoughts, reflections, and encouragement.</p>
          </div>
          <Link to="/short-reads" className="text-link">View all Short Reads <ArrowRight size={18} aria-hidden="true" /></Link>
        </div>
        {isLoading ? <p role="status">Loading Short Reads…</p>
          : error ? <p role="status">{error}</p>
            : !articles.length ? <p>No Short Reads have been published yet.</p>
              : <ShortReadsCarousel key={articles.map(({ id }) => id).join(":")} articles={articles} />}
      </div>
    </section>
  );
}
