// Experiment 8: Simple REST API using Node.js and Express.
const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Sample books stored in memory for this beginner example.
let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
  { id: 2, title: "Wings of Fire", author: "A. P. J. Abdul Kalam" }
];
let nextId = 3;

app.get("/", (req, res) => {
  res.send("Book API is running. Try GET /books");
});

// READ: return all books.
app.get("/books", (req, res) => {
  res.json(books);
});

// READ: return one book by id.
app.get("/books/:id", (req, res) => {
  const book = books.find(item => item.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});

// CREATE: add a new book.
app.post("/books", (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ message: "Title and author are required" });
  }
  const newBook = { id: nextId++, title, author };
  books.push(newBook);
  res.status(201).json(newBook);
});

// UPDATE: edit a book.
app.put("/books/:id", (req, res) => {
  const book = books.find(item => item.id === Number(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });
  const { title, author } = req.body;
  if (title) book.title = title;
  if (author) book.author = author;
  res.json(book);
});

// DELETE: remove a book.
app.delete("/books/:id", (req, res) => {
  const oldLength = books.length;
  books = books.filter(item => item.id !== Number(req.params.id));
  if (books.length === oldLength) {
    return res.status(404).json({ message: "Book not found" });
  }
  res.json({ message: "Book deleted successfully" });
});

app.listen(PORT, () => {
  console.log("Book API running at http://localhost:" + PORT);
});