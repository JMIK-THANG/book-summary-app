import { BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { getFalamBookTitle } from "../../data/bookTitles";
import "./PopularBooksSection.css";

export function PopularBooksSection({ mostViewedBooks = [] }) {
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
            const summary = String(book.description ?? "").trim() || String(book.summary ?? "").trim();
            const excerpt = summary.length > 220 ? `${summary.slice(0, 220).replace(/\s+\S*$/, "")}…` : summary;

            return (
              <li key={book.id}>
                <Link
                  to={`/books/${book.id}`}
                  className="popular-book-row"
                >
                  <div className="popular-book-image" aria-hidden="true">
                    {book.image ? (
                      <img src={book.image} alt="" loading="lazy" />
                    ) : (
                      <BookOpen />
                    )}
                  </div>

                  <div className="popular-book-copy">
                    <h3>{falamTitle || book.title}</h3>
                    {falamTitle && <p>Original title: <cite>{book.title}</cite></p>}

                    {book.author && (
                      <p className="popular-book-author">
                        By {String(book.author).replace(/^by\s+/i, "")}
                      </p>
                    )}

                    {excerpt && <p className="popular-book-description">{excerpt}</p>}

                    <span className="popular-book-action">
                      Read summary →
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
