import { ArrowRight, BookOpen } from "lucide-react";
import { Link } from "react-router-dom";
import { categories } from "../../data/categories";
import "./LatestBooksSection.css";

function getExcerpt(summary) {
  const text = String(summary ?? "")
    .replace(/^\s{0,3}#{1,6}\s+/gm, "")
    .replace(/\*\*|__/g, "")
    .replace(/\s+/g, " ")
    .trim();

  if (text.length <= 180) return text;
  const preview = text.slice(0, 180);
  return (preview.replace(/\s+\S*$/, "") || preview) + "…";
}

export const LatestBooksSection = ({ latestBooks }) => {
  if (!latestBooks?.length) return null;

  return (
    <section className="latest-books-section" aria-labelledby="latest-books-title">
      <div className="section-container">
        <div className="section-heading-row">
          <h2 id="latest-books-title">Freshly summarized</h2>
          <Link to="/library" className="primary-button">
            View all books <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="latest-books-grid">
          {latestBooks.map((book) => {
            const category = String(book.category ?? "").trim();
            const categoryName = categories.find(({ value }) => value === category.toLowerCase())?.name ?? category;
            const excerpt = getExcerpt(book.summary);
            const titleId = "latest-book-title-" + book.id;

            return (
              <Link
                to={"/library/" + book.id}
                key={book.id}
                className="latest-book-card"
                aria-labelledby={titleId}
              >
                <div className="latest-book-cover" aria-hidden="true">
                  {book.image ? <img src={book.image} alt="" loading="lazy" /> : <BookOpen size={38} />}
                </div>
                <div className="latest-book-information">
                  {categoryName && <span className="latest-book-category">{categoryName}</span>}
                  <h3 id={titleId}>{book.title}</h3>
                  {book.author && <p className="latest-book-author">By {String(book.author).replace(/^by\s+/i, "")}</p>}
                  {excerpt && <p className="latest-book-excerpt">{excerpt}</p>}
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
};
