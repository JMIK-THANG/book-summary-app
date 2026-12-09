import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { editorialEntrance } from "./editorialMotion";
import "./ShortReadsSection.css";

const articleDate = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

function ShortReadCard({ article }) {
  const excerpt = String(article.content ?? "").trim().replace(/\s+/g, " ");
  const date = article.created_at ? new Date(article.created_at) : null;
  const hasDate = date && Number.isFinite(date.getTime());

  return (
    <li>
      <Link className="home-short-read-link" to={`/short-reads/${article.id}`}>
        <div className="home-short-read-art" aria-hidden="true">
          {article.image && <img src={article.image} alt="" loading="lazy" />}
        </div>
        <h3>{article.title}</h3>
        {(article.author || excerpt) && (
          <p className="home-short-read-preview">
            {article.author}{article.author && excerpt && <span aria-hidden="true"> · </span>}{excerpt}
          </p>
        )}
        {hasDate && <time dateTime={date.toISOString()}>{articleDate.format(date)}</time>}
      </Link>
    </li>
  );
}

export function ShortReadsSection({ shortReads = [], isLoading, error, booksLoading }) {
  const articles = shortReads.slice(0, 12);
  const reducedMotion = useReducedMotion();
  const ready = !isLoading && !booksLoading;

  return (
    <motion.section
      key={ready}
      className="home-short-reads"
      aria-labelledby="home-short-reads-title"
      {...editorialEntrance(reducedMotion || !ready, 0, 28)}
      viewport={{ once: true, amount: "some", margin: "0px 0px -48px 0px" }}
    >
      <div className="section-container">
        <h2 id="home-short-reads-title" className="home-section-title">Short <span>Reads</span></h2>
        {isLoading ? <p role="status">Loading Short Reads…</p>
          : error ? <p role="status">{error}</p>
            : !articles.length ? <p>No Short Reads have been published yet.</p>
              : (
                <ul className="home-short-reads-grid">
                  {articles.map((article) => <ShortReadCard key={article.id} article={article} />)}
                </ul>
              )}
        <Link to="/short-reads" className="home-short-reads-view-all" aria-label="See all Short Reads">
          See all <span aria-hidden="true"><ArrowRight size={17} /></span>
        </Link>
      </div>
    </motion.section>
  );
}
