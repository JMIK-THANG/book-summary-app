import { getFalamBookTitle } from "../../data/bookTitles";

export function ShelfBookText({ book }) {
  const displayTitle = getFalamBookTitle(book) || book.title;

  return <h3 className="shelf-book-title">{displayTitle}</h3>;
}
