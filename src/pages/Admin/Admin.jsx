import { useState } from "react";
import AddBookModal from "../AddBookModal/AddBookModal";
import EditBookModal from "../EditBookModal/EditBookModal";
import "./Admin.css";

const BOOKS_PER_PAGE = 5;

const Admin = ({
  books,
  addBook,
  deleteBook,
  editBook,
}) => {
  const [isAddBookOpen, setIsAddBookOpen] = useState(false);
  const [isEditBookOpen, setIsEditBookOpen] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchText, setSearchText] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredBooks = books.filter((book) =>
    `${book.title} ${book.author}`
      .toLowerCase()
      .includes(searchText.toLowerCase()),
  );
  const totalPages = Math.ceil(filteredBooks.length / BOOKS_PER_PAGE);
  const startIndex = (currentPage - 1) * BOOKS_PER_PAGE;
  const currentBooks = filteredBooks.slice(startIndex, startIndex + BOOKS_PER_PAGE);

  return (
    <main className="admin-page">
      <section className="admin-hero">
        <div>
          <p className="admin-label">1989 ADMIN</p>
          <h1>Manage Book Summaries</h1>
          <p>Add, edit, or remove books in your library.</p>
        </div>
        <button type="button" className="admin-add-btn" onClick={() => setIsAddBookOpen(true)}>
          + Add New Book
        </button>
      </section>

      <section className="admin-stats">
        <div className="stat-card">
          <h3>{books.length}</h3>
          <div><p>Total Books</p><span>All books in your library</span></div>
        </div>
        <div className="stat-card">
          <h3>{filteredBooks.length}</h3>
          <div><p>Showing</p><span>Books matching your search</span></div>
        </div>
      </section>

      <section className="admin-books">
        <div className="admin-books-header">
          <h2>All Books</h2>
          <input
            type="text"
            placeholder="Search by title or author..."
            value={searchText}
            onChange={(event) => {
              setSearchText(event.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
        <div className="admin-table-wrapper">
          <table className="admin-table">
            <thead><tr><th>Cover</th><th>Title</th><th>Author</th><th>Category</th><th>Actions</th></tr></thead>
            <tbody>
              {currentBooks.map((book) => (
                <tr key={book.id}>
                  <td data-label="Cover"><img src={book.image} alt={book.title} /></td>
                  <td data-label="Title">{book.title}</td>
                  <td data-label="Author">{book.author}</td>
                  <td data-label="Category">{book.category || "Uncategorized"}</td>
                  <td data-label="Actions">
                    <div className="book-actions">
                      <button type="button" onClick={() => { setSelectedBook(book); setIsEditBookOpen(true); }}>Edit</button>
                      <button type="button" onClick={() => deleteBook(book.id)}>Delete</button>
                    </div>
                  </td>
                </tr>
              ))}
              {currentBooks.length === 0 && <tr><td colSpan="5" className="empty-message">No books found.</td></tr>}
            </tbody>
          </table>
        </div>
        {filteredBooks.length > BOOKS_PER_PAGE && (
          <div className="pagination">
            <p>Showing {startIndex + 1} to {Math.min(startIndex + BOOKS_PER_PAGE, filteredBooks.length)} of {filteredBooks.length} books</p>
            <div className="pagination-buttons">
              <button type="button" disabled={currentPage === 1} onClick={() => setCurrentPage((page) => page - 1)}>‹</button>
              <span>{currentPage}</span>
              <button type="button" disabled={currentPage === totalPages} onClick={() => setCurrentPage((page) => page + 1)}>›</button>
            </div>
          </div>
        )}
      </section>

      {isAddBookOpen && <AddBookModal onClose={() => setIsAddBookOpen(false)} addBook={addBook} />}
      {isEditBookOpen && selectedBook && (
        <EditBookModal book={selectedBook} editBook={editBook} onClose={() => { setIsEditBookOpen(false); setSelectedBook(null); }} />
      )}
    </main>
  );
};

export default Admin;
