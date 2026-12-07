# Q14 – MongoDB Shell (`mongosh`) Step-by-Step Practical Guide

## Objective
Design a Bookstore backend database (`BookstoreDB`) using `mongosh` with CRUD operations on the `books` collection (`title`, `author`, `isbn` unique, `publishedYear`, `genre`, `price`).

---

## Step 1: Open MongoDB Shell (`mongosh`)

- **If using Local MongoDB:**
  ```bash
  mongosh
  ```
- **If using MongoDB Atlas:**
  ```bash
  mongosh "mongodb+srv://<username>:<password>@<cluster-url>/"
  ```

---

## Step 2: Select / Create the Database

```js
use BookstoreDB
```

---

## Step 3: Make `isbn` Unique

```js
db.books.createIndex({ isbn: 1 }, { unique: true })
```

**Expected Output:** `isbn_1`

---

## Step 4: Create – Insert a Book (`insertOne`)

```js
db.books.insertOne({
  title: "Java",
  author: "James",
  isbn: "101",
  publishedYear: 2024,
  genre: "Programming",
  price: 500
})
```

*(If you try inserting another book with `isbn: "101"`, MongoDB throws `E11000 duplicate key error`.)*

---

## Step 5: Read – Display All Books (`find`)

```js
db.books.find()
```

---

## Step 6: Read – Find a Single Book by ISBN (`findOne`)

```js
db.books.findOne({ isbn: "101" })
```

---

## Step 7: Update – Update Price and Genre by ISBN (`updateOne`)

**Update book price:**
```js
db.books.updateOne(
  { isbn: "101" },
  { $set: { price: 600 } }
)
```

**Update book genre:**
```js
db.books.updateOne(
  { isbn: "101" },
  { $set: { genre: "Software" } }
)
```

*(Verify updated record:)*
```js
db.books.findOne({ isbn: "101" })
```

---

## Step 8: Delete – Remove Book by ISBN (`deleteOne`)

```js
db.books.deleteOne({ isbn: "101" })
```

**Expected Output:** `{ acknowledged: true, deletedCount: 1 }`

*(Verify deletion:)*
```js
db.books.find()
```
