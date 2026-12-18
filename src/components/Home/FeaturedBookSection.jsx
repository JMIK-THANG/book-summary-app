import { ArrowRight, BookOpen } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { getFalamBookTitle } from "../../data/bookTitles";
import "./FeaturedBookSection.css";

export function FeaturedBookSection({ books }) {
  const [previewBookId, setPreviewBookId] = useState(null);
  const book = books.find(({ title, summary }) => (
    title?.trim().toLowerCase() === "how to know a person" && summary?.trim()
  )) ?? books.find(({ summary }) => summary?.trim());

  if (!book) return null;

  const falamTitle = getFalamBookTitle(book);
  const lines = book.summary.trim().split(/\r?\n/);
  if ([falamTitle, book.title].some((title) => title && lines[0].trim().toLowerCase() === title.trim().toLowerCase())) {
    lines.shift();
  }
  const body = lines.join("\n").trim();
  const words = Array.from(body.matchAll(/\S+/g));
  const expanded = previewBookId === book.id;
  const limit = expanded ? 82 : 38;
  const cut = words[limit]?.index;
  const excerpt = body.slice(0, cut).trimEnd();
  const paragraphs = excerpt.split(/\n\s*\n/);

  return (
    <section className="home-featured-book" aria-labelledby="home-featured-section-title">
      <div className="section-container">
        <header className="home-featured-book-intro">
          <h2 id="home-featured-section-title">Start with One Book</h2>
          <p lang="cfm">Cabu pakhat in thawk aw</p>
        </header>
        <div className="home-featured-book-grid">
          <header className="home-featured-book-heading">
            <h3 className="home-section-title">{falamTitle || book.title}</h3>
          </header>
          <div className="home-featured-book-cover" aria-hidden="true">
            {book.image ? <img src={book.image} alt="" loading="lazy" /> : <BookOpen size={48} />}
          </div>
          <div className="home-featured-book-copy">
            <div id="home-featured-book-excerpt" className="home-featured-book-excerpt" data-expanded={expanded}>
              {excerpt && paragraphs.map((paragraph, index) => (
                <p key={index}>
                  {paragraph}{cut !== undefined && index === paragraphs.length - 1 && "…"}
                </p>
              ))}
            </div>
            <div className="home-featured-book-actions">
              {excerpt && (
                <button
                  type="button"
                  className="home-featured-book-preview"
                  data-short={words.length <= 38}
                  aria-expanded={expanded}
                  aria-controls="home-featured-book-excerpt"
                  onClick={() => setPreviewBookId(expanded ? null : book.id)}
                >
                  {expanded ? "Hide preview" : "Preview"}
                </button>
              )}
              <Link to={`/books/${book.id}`} className="primary-button home-featured-book-action">
                Full summary <ArrowRight size={18} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
