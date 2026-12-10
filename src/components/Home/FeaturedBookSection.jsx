import { ArrowRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { getFalamBookTitle } from "../../data/bookTitles";
import "./FeaturedBookSection.css";

export function FeaturedBookSection({ books }) {
  const book = books.find(({ title, summary }) => (
    title?.trim().toLowerCase() === "how to know a person" && summary?.trim()
  )) ?? books.find(({ summary }) => summary?.trim());

  if (!book) return null;

  const falamTitle = getFalamBookTitle(book);
  const lines = book.summary.trim().split(/\r?\n/);
  if ([falamTitle, book.title].some((title) => title && lines[0].trim().toLowerCase() === title.trim().toLowerCase())) {
    lines.shift();
  }
  const words = lines.join(" ").trim().split(/\s+/).filter(Boolean);
  const opening = words.slice(0, 38).join(" ");
  const preview = words.slice(38, 82).join(" ");

  return (
    <section className="home-featured-book" aria-labelledby="home-featured-book-title">
      <div className="section-container">
        <p className="home-featured-book-label">Start with One Book</p>
        <div className="home-featured-book-grid">
          <header className="home-featured-book-heading">
            <h2 id="home-featured-book-title" className="home-section-title">{falamTitle || book.title}</h2>
            {(falamTitle || book.author) && (
              <p>
                {falamTitle && <cite>{book.title}</cite>}
                {falamTitle && book.author && <span aria-hidden="true"> · </span>}
                {book.author}
              </p>
            )}
          </header>
          <div className="home-featured-book-cover" aria-hidden="true">
            {book.image ? <img src={book.image} alt="" loading="lazy" /> : <BookOpen size={48} />}
          </div>
          <div className="home-featured-book-copy">
            {opening && <p>{opening}{preview && "…"}</p>}
            {preview && (
              <details>
                <summary>Read preview</summary>
                <p>{preview}{words.length > 82 && "…"}</p>
              </details>
            )}
            <Link to={`/books/${book.id}`} className="primary-button home-featured-book-action">
              Read full summary <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
