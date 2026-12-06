# Q14 – Bookstore CRUD Operations (Detailed Explanation)

## A. Objective

Design and implement a Bookstore backend system in Express.js and MongoDB supporting full CRUD operations on a `books` collection, enforcing unique `isbn` values.

## B. Concepts Used

- **Express.js REST API:** Routing HTTP methods (`POST`, `GET`, `PUT`, `DELETE`) to MongoDB collection queries.
- **`express.json()` Middleware:** Parses incoming JSON request bodies into `req.body`.
- **Unique Index (`createIndex({ isbn: 1 }, { unique: true })`):** Database-level constraint preventing duplicate ISBN entries (throws MongoDB error code `11000`).
- **Route Parameters (`req.params.isbn`):** Extracts `:isbn` directly from the URL.
- **`$set` Update Operator:** Updates only specified fields (`price`, `genre`, etc.) without overwriting the rest of the document.

## C. Folder and File Structure

- `server.js`: Express server, MongoDB connection, unique index setup, and CRUD routes.
- `testCrud.js`: Automated verification script testing Create, Duplicate check, Read All, Read by ISBN, Update, and Delete.
- `package.json`: Dependencies (`express`, `mongodb`, `dotenv`) and scripts.
- `.env.example` & `.gitignore`: Configuration template and ignore rules.

## D. Complete Code Explanation

### 1. Enforcing Unique ISBN (`server.js`)

```js
await booksCollection.createIndex({ isbn: 1 }, { unique: true });
```

- **What it does:** Creates an ascending unique index on `isbn`. Any duplicate insert raises error code `11000`, which the `POST /books` handler catches and converts to HTTP `409 Conflict`.

### 2. Create (`POST /books`) & Read (`GET /books`, `GET /books/:isbn`)

- `POST /books` validates all 6 fields, converts `publishedYear` and `price` to `Number`, and calls `booksCollection.insertOne(bookDocument)`.
- `GET /books` calls `booksCollection.find({}).toArray()`.
- `GET /books/:isbn` calls `booksCollection.findOne({ isbn: req.params.isbn })` and returns `404` if not found.

### 3. Update (`PUT /books/:isbn`) & Delete (`DELETE /books/:isbn`)

```js
const result = await booksCollection.updateOne(
  { isbn: req.params.isbn },
  { $set: updates }
);
```

- **How it works:** Builds an `updates` object from provided fields (`price`, `genre`, etc.), updates only those fields using `$set`, and checks `result.matchedCount === 0` to return `404` if the ISBN does not exist.
- `DELETE /books/:isbn` calls `booksCollection.deleteOne({ isbn: req.params.isbn })` and checks `result.deletedCount === 0`.

## E. Execution Flow

`HTTP Request` → `Express Route` → `Validation` → `MongoDB booksCollection Operation` → `JSON HTTP Response (200/201/400/404/409)`.

## F. Important Functions and Syntax

- `collection.createIndex({ isbn: 1 }, { unique: true })`: Enforces unique ISBNs.
- `collection.findOne({ isbn })`: Finds one book document.
- `collection.updateOne({ isbn }, { $set: updates })`: Updates matching book fields.
- `collection.deleteOne({ isbn })`: Removes matching book document.

## G. Expected Output

All 5 CRUD endpoints succeed, duplicate ISBN inserts return HTTP 409, and missing ISBN lookups return HTTP 404.

## H. Practical Examination Viva Questions

1. **How is ISBN uniqueness enforced in MongoDB?**
   - By creating a unique index: `booksCollection.createIndex({ isbn: 1 }, { unique: true })`.
2. **What MongoDB error code is thrown when a unique constraint is violated?**
   - Error code `11000` (Duplicate Key Error).
3. **Why do we use `$set` inside `updateOne()`?**
   - `$set` modifies only the specified fields instead of replacing the entire document.
4. **What is the difference between `find()` and `findOne()`?**
   - `find()` returns a cursor of all matching documents; `findOne()` returns the first matching document object (or `null`).
5. **What HTTP status codes are used for Created, Bad Request, Not Found, and Conflict?**
   - `201` Created, `400` Bad Request, `404` Not Found, `409` Conflict.

## I. Important Points to Remember

- Always call `app.use(express.json())` so `req.body` is parsed.
- Check `matchedCount` on `updateOne` and `deletedCount` on `deleteOne`.
- Handle error code `11000` for unique fields.
