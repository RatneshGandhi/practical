# Q13 – Inventory Management System (Detailed Explanation)

## A. Objective

Build an inventory management script for a small electronics store using MongoDB (`products` collection) with fields `name`, `category`, `price`, `stock`, and `createdAt`, performing:
1. Inserting one product with `insertOne()`.
2. Inserting multiple products with `insertMany()`.
3. Deleting products whose `createdAt` date is on or before 2024.
4. Querying `"Mobile Phones"` using `find()`.

## B. Concepts Used

- **MongoDB Node.js Driver (`MongoClient`):** Official library to connect Node.js directly to MongoDB and run collection operations.
- **CRUD Operations:** `insertOne()`, `insertMany()`, `deleteMany()`, and `find()`.
- **MongoDB Query Operators (`$lte`):** "Less than or equal to" comparison operator used for date filtering.
- **BSON `Date` Objects:** Storing `createdAt` as `new Date(...)` enables accurate chronological comparisons.
- **Environment Variables (`dotenv`):** Loads `MONGO_URI` and `DB_NAME` from `.env` without hardcoding credentials.

## C. Folder and File Structure

- `inventory.js`: Connects to MongoDB and runs all four required inventory operations sequentially.
- `package.json`: Lists `mongodb` and `dotenv` dependencies.
- `.env.example`: Template environment configuration.
- `.gitignore`: Excludes `node_modules` and `.env`.

## D. Complete Code Explanation

### 1. Connecting to MongoDB (`inventory.js`)

```js
const client = new MongoClient(MONGO_URI);
await client.connect();
const db = client.db(DB_NAME);
const products = db.collection("products");
```

- **What it does:** Opens a connection to MongoDB, selects `electronics_store_db`, and gets a handle to the `products` collection.

### 2. Inserting Products (`insertOne` & `insertMany`)

```js
const insertOneResult = await products.insertOne({
  name: "iPhone 16 Pro",
  category: "Mobile Phones",
  price: 1199,
  stock: 15,
  createdAt: new Date("2025-03-10"),
});

const insertManyResult = await products.insertMany(multipleProducts);
```

- **How it works:** Inserts 1 document first, then inserts 5 more documents (including products from 2023, 2024, and 2025).

### 3. Date Comparison & Deletion (`deleteMany`)

```js
const cutoffDate = new Date("2024-12-31T23:59:59.999Z");
const deleteResult = await products.deleteMany({
  createdAt: { $lte: cutoffDate },
});
```

- **Why `2024-12-31T23:59:59.999Z`:** Any product created at any time during 2024 or earlier (e.g., `2024-12-31` or `2023-05-12`) satisfies `$lte` (`<=`) and is deleted, while 2025 products remain.

### 4. Searching Mobile Phones (`find`)

```js
const mobilePhones = await products
  .find({ category: "Mobile Phones" })
  .toArray();
```

- **What it does:** `find()` returns a cursor of matching documents; `.toArray()` converts the cursor into a JavaScript array for display with `console.table()`.

## E. Execution Flow

`Connect MongoClient` → `Clear old test docs` → `insertOne()` → `insertMany()` → `deleteMany(createdAt <= 2024)` → `find(Mobile Phones)` → `Display table` → `client.close()`.

## F. Important Functions and Syntax

- `collection.insertOne(doc)`: Inserts one document.
- `collection.insertMany(docsArray)`: Inserts an array of documents.
- `collection.deleteMany({ field: { $lte: value } })`: Deletes all matching documents.
- `collection.find(filter).toArray()`: Queries matching documents as an array.

## G. Expected Output

6 products are inserted, 3 products from 2023–2024 are deleted, and 2 remaining Mobile Phones (`iPhone 16 Pro` and `Samsung Galaxy S25`) are printed in a formatted table.

## H. Practical Examination Viva Questions

1. **What is the difference between `insertOne()` and `insertMany()`?**
   - `insertOne()` inserts a single document object; `insertMany()` inserts an array of multiple documents in one operation.
2. **What does `$lte` stand for in MongoDB?**
   - Less Than or Equal (`<=`).
3. **Why should `createdAt` be stored as a `Date` object instead of a string?**
   - `Date` objects allow accurate chronological range comparisons (`$lte`, `$gte`), whereas strings compare alphabetically.
4. **What does `collection.find()` return?**
   - A Cursor object, which must be converted with `.toArray()` (or iterated) to retrieve the actual documents.
5. **Why do we call `await client.close()` in a `finally` block?**
   - So the database connection always closes cleanly, even if an error occurs mid-script.

## I. Important Points to Remember

- `$lte` = less than or equal; `$gt` = greater than.
- Always call `.toArray()` after `.find(...)` in the Node.js MongoDB driver.
- Keep database credentials in `.env`, never hardcoded in source files.
