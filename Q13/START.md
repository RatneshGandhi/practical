# Q13 – Inventory Management System (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q13
- **Question Title:** MongoDB Inventory Management CRUD
- **Short Description:** Build an electronics store inventory script using MongoDB to insert products via `insertOne()` and `insertMany()`, delete products with `createdAt` on or before 2024, and search for Mobile Phones using `find()`.
- **Technologies Used:** Node.js, MongoDB, Official MongoDB Node.js Driver (`mongodb`), `dotenv`.

## B. Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **MongoDB Community Server** running locally (`mongodb://127.0.0.1:27017`) or MongoDB Atlas URI
- **MongoDB Compass** or `mongosh` (optional, for inspecting collections)

## C. Dependencies and Installation Commands

Dependencies in `package.json`:
- `mongodb`
- `dotenv`

```bash
cd Q13
npm install
```

## D. Step-by-Step Execution

1. Ensure the MongoDB server is running locally (on Windows, verify the `MongoDB` service is running; or start `mongod`).
2. Navigate to `Q13`:

```bash
cd Q13
```

3. Install dependencies:

```bash
npm install
```

4. *(Optional)* Copy `.env.example` to `.env` if you want to customize the connection string or database name:

```bash
copy .env.example .env
```

Default values (used automatically if `.env` is omitted):
- `MONGO_URI=mongodb://127.0.0.1:27017`
- `DB_NAME=electronics_store_db`

5. Run the inventory script:

```bash
node inventory.js
```

*(Or `npm start`.)*

## E. Expected Output

```text
Connected to MongoDB successfully.

1. Inserted 1 product using insertOne(). Inserted ID: new ObjectId('...')
2. Inserted 5 products using insertMany().

All products before deletion: 6

3. Deleted 3 product(s) with createdAt on or before 2024.

4. Mobile Phones found after cleanup:
┌─────────┬──────────────────────┬─────────────────┬───────┬───────┬──────────────┐
│ (index) │ name                 │ category        │ price │ stock │ createdAt    │
├─────────┼──────────────────────┼─────────────────┼───────┼───────┼──────────────┤
│ 0       │ 'iPhone 16 Pro'      │ 'Mobile Phones' │ 1199  │ 15    │ '2025-03-10' │
│ 1       │ 'Samsung Galaxy S25' │ 'Mobile Phones' │ 999   │ 25    │ '2025-02-15' │
└─────────┴──────────────────────┴─────────────────┴───────┴───────┴──────────────┘
Remaining products in inventory: 3

MongoDB connection closed.
```

## F. Common Errors and Solutions

1. **`MongoServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017`**
   - **Cause:** MongoDB Server is not running.
   - **Solution:** Start the MongoDB service (`net start MongoDB` in an elevated prompt on Windows, or launch `mongod`).

2. **`Cannot find module 'mongodb'`**
   - **Cause:** Dependencies not installed.
   - **Solution:** Run `npm install` inside `Q13/`.

3. **Wrong products deleted or retained**
   - **Cause:** Comparing `createdAt` as strings instead of `Date` objects.
   - **Solution:** Ensure `createdAt` values and the `$lte` cutoff are JavaScript `Date` objects (`new Date("2024-12-31T23:59:59.999Z")`).
