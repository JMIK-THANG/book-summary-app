import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { getBookCategories, normalizeCategory } from "../../data/categories";
import { ShelfBookCover } from "./ShelfBookCover";
import { ShelfBookText } from "./ShelfBookText";
import "./CategorySection.css";

export default function CategorySection({ books, contentLoading, error }) {
  const [selected, setSelected] = useState("");
  const reducedMotion = useReducedMotion();
  const categories = getBookCategories(books);
  const active = categories.find(({ value }) => value === selected) ?? categories[0];
  const categoryBooks = active
    ? books.filter((book) => normalizeCategory(book.category) === active.value).slice(0, 6)
    : [];

  return (
    <section className="home-categories" aria-labelledby="home-categories-title">
      <div className="section-container">
        <header className="category-explore-heading">
          <h2 id="home-categories-title" className="home-section-title">Explore by <span>Category</span></h2>
          <p>Na duhmi thulu hril in na siar thawk thei</p>
        </header>

        {contentLoading && <p className="category-explore-status" role="status">Loading books…</p>}
        {!contentLoading && error && <p className="category-explore-status" role="status">{error}</p>}
        {!contentLoading && !error && !active && (
          <p className="category-explore-status" role="status">No categorized books are available yet.</p>
        )}
        {!contentLoading && !error && active && (
          <>
            <div className="category-explore-tabs">
              <div role="group" aria-label="Book categories">
                {categories.map(({ name, value }) => (
                  <button
                    key={value}
                    type="button"
                    aria-pressed={active.value === value}
                    aria-controls="category-explore-results"
                    onClick={(event) => {
                      setSelected(value);
                      event.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
                    }}
                  >
                    {name}
                  </button>
                ))}
              </div>
            </div>

            <div id="category-explore-results" aria-label={active.name} role="region">
              <motion.ul
                key={active.value}
                className="category-explore-books"
                initial={reducedMotion ? false : { opacity: 0.45 }}
                animate={{ opacity: 1 }}
                transition={{ duration: reducedMotion ? 0 : 0.22, ease: "easeOut" }}
              >
                {categoryBooks.map((book) => (
                  <li key={book.id}>
                    <Link to={`/books/${book.id}`} className="shelf-book-link">
                      <div className="latest-book-card"><ShelfBookCover image={book.image} /></div>
                      <ShelfBookText book={book} />
                    </Link>
                  </li>
                ))}
              </motion.ul>
            </div>

            <Link to={`/library?category=${encodeURIComponent(active.value)}`} className="category-explore-all">
              {active.name} cabu dang pawl <ArrowRight size={17} aria-hidden="true" />
            </Link>
          </>
        )}
      </div>
    </section>
  );
}
