import { getFalamBookTitle } from "../../data/bookTitles";

export function ShelfBookText({ book }) {
  const falamTitle = getFalamBookTitle(book);

  return (
    <div className="shelf-book-text">
      <h3>{falamTitle || book.title}</h3>
      {falamTitle && <p className="shelf-book-original"><cite>{book.title}</cite></p>}
    </div>
  );
}
