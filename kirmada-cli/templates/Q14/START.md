# Q14 – Bookstore CRUD Operations (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q14
- **Question Title:** MongoDB Bookstore CRUD Backend
- **Short Description:** Build a backend REST API using Express.js and MongoDB to manage bookstore records (`title`, `author`, `isbn`, `publishedYear`, `genre`, `price`) supporting Create, Read All, Read by ISBN, Update by ISBN, and Delete by ISBN with unique ISBN enforcement.
- **Technologies Used:** Node.js, Express.js, MongoDB, Official MongoDB Driver (`mongodb`), `dotenv`.

## B. Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **MongoDB Community Server** running locally (`mongodb://127.0.0.1:27017`)
- **Postman**, **Thunder Client**, or `curl` (optional; an automated `npm test` script is also included)

## C. Dependencies and Installation Commands

Dependencies in `package.json`:
- `express`
- `mongodb`
- `dotenv`

```bash
cd Q14
npm install
```

## D. Step-by-Step Execution

1. Ensure MongoDB is running locally.
2. Open **Terminal 1** in `Q14`, install dependencies, and start the server:

```bash
cd Q14
npm install
npm start
```

*(Optional: copy `.env.example` to `.env` to change `PORT`, `MONGO_URI`, or `DB_NAME`. Default port is `5001`.)*

3. Open **Terminal 2** in `Q14` and run the built-in CRUD verification script:

```bash
cd Q14
npm test
```

### API Endpoints to Test Manually (Postman / curl)

- **Create Book:** `POST http://localhost:5001/books`
  ```json
  {
    "title": "Clean Code",
    "author": "Robert C. Martin",
    "isbn": "978-0132350884",
    "publishedYear": 2008,
    "genre": "Software Engineering",
    "price": 42.5
  }
  ```
- **Read All Books:** `GET http://localhost:5001/books`
- **Read Book by ISBN:** `GET http://localhost:5001/books/978-0132350884`
- **Update Book by ISBN:** `PUT http://localhost:5001/books/978-0132350884`
  ```json
  {
    "price": 39.99,
    "genre": "Programming Best Practices"
  }
  ```
- **Delete Book by ISBN:** `DELETE http://localhost:5001/books/978-0132350884`

## E. Expected Output

**Terminal 1 (`npm start`):**
```text
Connected to MongoDB and ensured unique index on isbn.
Bookstore server running at http://localhost:5001
```

**Terminal 2 (`npm test`):**
- `POST /books` returns `201` (and duplicate ISBN returns `409`).
- `GET /books` returns `200` with the array of books.
- `GET /books/:isbn` returns `200` with the matching book.
- `PUT /books/:isbn` returns `200` with updated `price` and `genre`.
- `DELETE /books/:isbn` returns `200` confirming deletion.

## F. Common Errors and Solutions

1. **`409 Conflict: A book with this ISBN already exists.`**
   - **Cause:** Attempting to insert a book with an ISBN already present in the `books` collection.
   - **Solution:** Use a unique `isbn` value or update/delete the existing record.

2. **`EADDRINUSE: address already in use :::5001`**
   - **Cause:** Port `5001` is occupied by another process.
   - **Solution:** Set a different `PORT` in `.env` (e.g., `PORT=5010`) or stop the other process.

3. **`MongoServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017`**
   - **Cause:** MongoDB service is not running.
   - **Solution:** Start MongoDB before running `npm start`.
