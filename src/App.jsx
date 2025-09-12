import './App.css'

const books = [
  { title: "Atomic Habits", author: "James Clear" },
  { title: "The Alchemist", author: "Paulo Coelho" },
  { title: "Deep Work", author: "Cal Newport" }
];

function App() {
  return (
    <div className="app-container">
      <h1>Book Recommendation App</h1>
      <ul>
        {books.map((book, idx) => (
          <li key={idx}>
            <strong>{book.title}</strong> by {book.author}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
