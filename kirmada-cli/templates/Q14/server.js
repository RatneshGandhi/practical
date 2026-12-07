// Q14: Bookstore CRUD Backend using Express and MongoDB Node.js Driver

require("dotenv").config();
const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5001;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "bookstore_db";

let booksCollection;

async function connectDatabase() {
  const client = new MongoClient(MONGO_URI);
  await client.connect();
  const db = client.db(DB_NAME);
  booksCollection = db.collection("books");

  // Ensure ISBN uniqueness using a unique index
  await booksCollection.createIndex({ isbn: 1 }, { unique: true });
  console.log("Connected to MongoDB and ensured unique index on isbn.");
}

// 1. CREATE: Insert a new book
app.post("/books", async (req, res) => {
  try {
    const { title, author, isbn, publishedYear, genre, price } = req.body;

    if (
      !title ||
      !author ||
      !isbn ||
      publishedYear === undefined ||
      !genre ||
      price === undefined
    ) {
      return res.status(400).json({
        error:
          "All fields (title, author, isbn, publishedYear, genre, price) are required.",
      });
    }

    const bookDocument = {
      title: String(title).trim(),
      author: String(author).trim(),
      isbn: String(isbn).trim(),
      publishedYear: Number(publishedYear),
      genre: String(genre).trim(),
      price: Number(price),
    };

    const result = await booksCollection.insertOne(bookDocument);
    res.status(201).json({
      message: "Book added successfully.",
      insertedId: result.insertedId,
      book: bookDocument,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res
        .status(409)
        .json({ error: "A book with this ISBN already exists." });
    }
    res.status(500).json({ error: error.message });
  }
});

// 2. READ ALL: Retrieve all books
app.get("/books", async (req, res) => {
  try {
    const books = await booksCollection.find({}).toArray();
    res.json(books);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. READ ONE: Retrieve a single book using ISBN
app.get("/books/:isbn", async (req, res) => {
  try {
    const book = await booksCollection.findOne({ isbn: req.params.isbn });
    if (!book) {
      return res.status(404).json({ error: "Book not found." });
    }
    res.json(book);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. UPDATE: Update book details (such as price or genre) using ISBN
app.put("/books/:isbn", async (req, res) => {
  try {
    const { title, author, publishedYear, genre, price } = req.body;
    const updates = {};

    if (title !== undefined) updates.title = String(title).trim();
    if (author !== undefined) updates.author = String(author).trim();
    if (publishedYear !== undefined)
      updates.publishedYear = Number(publishedYear);
    if (genre !== undefined) updates.genre = String(genre).trim();
    if (price !== undefined) updates.price = Number(price);

    if (Object.keys(updates).length === 0) {
      return res
        .status(400)
        .json({ error: "Provide at least one field to update." });
    }

    const result = await booksCollection.updateOne(
      { isbn: req.params.isbn },
      { $set: updates }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Book not found." });
    }

    const updatedBook = await booksCollection.findOne({
      isbn: req.params.isbn,
    });
    res.json({
      message: "Book updated successfully.",
      book: updatedBook,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. DELETE: Remove a book using ISBN
app.delete("/books/:isbn", async (req, res) => {
  try {
    const result = await booksCollection.deleteOne({ isbn: req.params.isbn });
    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Book not found." });
    }
    res.json({ message: "Book deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Bookstore server running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to start server:", error.message);
    process.exit(1);
  });
