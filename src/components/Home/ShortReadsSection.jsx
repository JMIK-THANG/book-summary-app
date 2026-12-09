import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "motion/react";
import { editorialEntrance } from "./editorialMotion";
import "./ShortReadsSection.css";

const paperMotion = {
  enter: (direction) => ({ x: direction * 14, rotate: direction * 1.6, opacity: .75, zIndex: 1 }),
  settled: { x: 0, rotate: 0, opacity: 1, zIndex: 1 },
  exit: (direction) => ({
    x: [0, direction * -88, 0],
    rotate: [0, direction * -7, direction * -2],
    zIndex: [3, 3, 0, 0],
    opacity: [1, 1, 0],
    transition: {
      duration: .45,
      ease: "easeInOut",
      times: [0, .5, 1],
      zIndex: { times: [0, .49, .51, 1], ease: "linear" },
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
        : { duration: .45, ease: [.42, 0, .58, 1] }}
    >
      <Link to={`/short-reads/${article.id}`} className="home-short-read-link" draggable={false}>
        <h3>{article.title}</h3>
        {article.author && <p className="home-short-read-author">By {article.author}</p>}
        {excerpt && <p className="home-short-read-excerpt">{excerpt}</p>}
        <span className="home-short-read-action">Continue reading <span aria-hidden="true">→</span></span>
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
      className="home-short-reads-carousel"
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
        onPan={(_, { offset }) => {
          if (Math.abs(offset.x) >= 10 && Math.abs(offset.x) > Math.abs(offset.y)) {
            didSwipe.current = true;
          }
        }}
        onPanEnd={count > 1 ? (event, { offset }) => {
          const threshold = event.pointerType === "touch" ? 28 : 40;
          if (event.type === "pointercancel" || Math.abs(offset.x) < threshold || Math.abs(offset.x) <= Math.abs(offset.y)) return;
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
        <button type="button" aria-label="Next article" disabled={index === count - 1} onClick={() => step(1)}>
          <ArrowRight size={20} aria-hidden="true" />
        </button>
      </div>
      <div className="home-short-reads-dots" role="group" aria-label="Choose an article">
        {articles.map((article, target) => (
          <button
            key={article.id}
            type="button"
            aria-label={`Article ${target + 1} of ${count}: ${article.title}`}
            aria-current={target === index ? "true" : undefined}
            onClick={() => setSlide((current) => target === current.index
              ? current
              : { index: target, direction: Math.sign(target - current.index) })}
          />
        ))}
      </div>
      <span className="home-short-reads-status" aria-live="polite" aria-atomic="true">
        Article {index + 1} of {count}: {articles[index].title}
      </span>
    </div>
  );
}

export function ShortReadsSection({ shortReads = [], isLoading, error, booksLoading }) {
  const articles = shortReads.slice(0, 5);
  const reducedMotion = useReducedMotion();
  const ready = !isLoading && !booksLoading;

  return (
    <motion.section key={ready} className="home-short-reads" aria-labelledby="home-short-reads-title"
      {...editorialEntrance(reducedMotion || !ready, 0, 32)}
    >
      <div className="section-container home-short-reads-layout">
        <div className="home-short-reads-intro">
          <h2 id="home-short-reads-title" className="home-section-title">Short <span>Reads</span></h2>
          <p>A quiet place for brief thoughts, reflections, and encouragement.</p>
        </div>
        {isLoading ? <p role="status">Loading Short Reads…</p>
          : error ? <p role="status">{error}</p>
            : !articles.length ? <p>No Short Reads have been published yet.</p>
              : <ShortReadsCarousel key={articles.map(({ id }) => id).join(":")} articles={articles} />}
        <Link to="/short-reads" className="primary-button home-short-reads-view-all">
          View all Short Reads <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </div>
    </motion.section>
  );
}
