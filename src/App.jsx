import { useState } from "react";
import "./App.css";

function App() {
  const [books, setBooks] = useState([
    { title: "Atomic Habits", author: "James Clear", genre: "Self-help", rating: 4.8 },
    { title: "The Alchemist", author: "Paulo Coelho", genre: "Fiction", rating: 4.6 },
    { title: "Deep Work", author: "Cal Newport", genre: "Productivity", rating: 4.5 },
  ]);

  const [search, setSearch] = useState("");
  const [newBook, setNewBook] = useState({ title: "", author: "", genre: "", rating: "" });

  // Handle form input
  const handleChange = (e) => {
    const { name, value } = e.target;
    setNewBook((prev) => ({ ...prev, [name]: value }));
  };

  // Add a new book
  const handleAddBook = (e) => {
    e.preventDefault();
    if (!newBook.title || !newBook.author) return alert("Please enter at least Title and Author");

    setBooks([...books, { ...newBook, rating: parseFloat(newBook.rating) || "N/A" }]);
    setNewBook({ title: "", author: "", genre: "", rating: "" });
  };

  // Delete a book
  const handleDelete = (index) => {
    const updatedBooks = books.filter((_, idx) => idx !== index);
    setBooks(updatedBooks);
  };

  // Fuzzy search filter
  const filteredBooks = books
    .filter((book) => {
      const term = search.toLowerCase();
      return (
        book.title.toLowerCase().includes(term) ||
        book.author.toLowerCase().includes(term) ||
        book.genre.toLowerCase().includes(term)
      );
    })
    .sort((a, b) => (b.rating === "N/A" ? -1 : b.rating - a.rating)); // Sort by rating descending

  return (
    <div className="app-container">
      <h1>📚 Book Recommendation App</h1>

      {/* Search bar */}
      <input
        type="text"
        placeholder="🔍 Search by title, author, or genre..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="search-bar"
      />

      {/* Add book form */}
      <form className="book-form" onSubmit={handleAddBook}>
        <input type="text" name="title" value={newBook.title} onChange={handleChange} placeholder="Book Title" required />
        <input type="text" name="author" value={newBook.author} onChange={handleChange} placeholder="Author" required />
        <input type="text" name="genre" value={newBook.genre} onChange={handleChange} placeholder="Genre" />
        <input type="number" step="0.1" name="rating" value={newBook.rating} onChange={handleChange} placeholder="Rating (1-5)" />
        <button type="submit">➕ Add Book</button>
      </form>

      {/* Book list */}
      <div className="book-list">
        {filteredBooks.length > 0 ? (
          filteredBooks.map((book, idx) => (
            <div key={idx} className="book-card">
              <h2>{book.title}</h2>
              <p>👤 {book.author}</p>
              <p>🏷 {book.genre || "Unknown Genre"}</p>
              <p>⭐ {book.rating || "No Rating"}</p>
              <button onClick={() => handleDelete(idx)} className="delete-btn">🗑 Delete</button>
            </div>
          ))
        ) : (
          <p>No books found.</p>
        )}
      </div>
    </div>
  );
}

export default App;
