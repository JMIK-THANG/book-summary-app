import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { getFalamBookTitle } from "../../data/bookTitles";
import "./PopularBooksSection.css";

const splitReveal = {
  hidden: { opacity: 0.2, "--popular-reveal-offset": 1 },
  visible: (delay) => ({
    opacity: 1,
    "--popular-reveal-offset": 0,
    transition: { duration: 0.7, delay, ease: "easeOut" },
  }),
};

export function PopularBooksSection({ mostViewedBooks = [] }) {
  const reducedMotion = useReducedMotion();
  if (!mostViewedBooks.length) return null;

  return (
    <section className="popular-section" aria-labelledby="most-read-title">
      <div className="section-container">
        <div className="popular-heading">
          <div>
            <h2 id="most-read-title" className="home-section-title">
              Most <span>Read</span>
            </h2>
            <p>Readers’ favorite articles.</p>
          </div>
        </div>

        <ul id="most-read-track" className="popular-list">
          {mostViewedBooks.map((book) => {
            const falamTitle = getFalamBookTitle(book);
            const author = book.author?.trim().replace(/^by\s+/i, "");
            const summary = [book.description, book.summary].map((value) => {
              const text = String(value ?? "").trim();
              const repeatedTitle = [falamTitle, book.title?.trim()].find((title) => {
                if (!title || !text.toLowerCase().startsWith(title.toLowerCase())) return false;
                const next = text.charAt(title.length);
                return !next || /[\s:.,;!?–—-]/.test(next);
              });
              return repeatedTitle ? text.slice(repeatedTitle.length).replace(/^[\s:.,;!?–—-]+/, "") : text;
            }).find(Boolean) || "";
            const excerpt = summary.length > 220 ? `${summary.slice(0, 220).replace(/\s+\S*$/, "")}…` : summary;

            return (
              <motion.li key={book.id}
                initial={reducedMotion ? false : "hidden"}
                whileInView={reducedMotion ? undefined : "visible"}
                viewport={{ once: true, amount: 0.18 }}
              >
                <Link
                  to={`/books/${book.id}`}
                  className="popular-book-row"
                >
                  <motion.div className="popular-book-image" variants={splitReveal} custom={0} aria-hidden="true">
                    {book.image ? (
                      <img src={book.image} alt="" loading="lazy" />
                    ) : (
                      <BookOpen />
                    )}
                  </motion.div>

                  <motion.div className="popular-book-copy" variants={splitReveal} custom={0.08}>
                    <h3>{falamTitle || book.title}</h3>
                    {(falamTitle || author) && (
                      <p className="popular-book-meta">
                        {falamTitle && <cite>{book.title}</cite>}
                        {falamTitle && author && <span className="popular-book-meta-dot" aria-hidden="true">·</span>}
                        {author && <span>{author}</span>}
                      </p>
                    )}

                    {excerpt && <p className="popular-book-description">{excerpt}</p>}

                    <span className="popular-book-action">
                      Read summary →
                    </span>
                  </motion.div>
                </Link>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
