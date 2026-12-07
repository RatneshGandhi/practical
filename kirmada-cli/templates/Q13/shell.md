# Q13 – MongoDB Shell (`mongosh`) Step-by-Step Practical Guide

## Objective
Build an inventory management database (`InventoryDB`) for an electronics store using `mongosh`: insert products (`name`, `category`, `price`, `stock`, `createdAt`) using `insertOne()` and `insertMany()`, delete products created on or before 2024, and find Mobile phones.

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
use InventoryDB
```

---

## Step 3: Insert One Product (`insertOne`)

```js
db.products.insertOne({
  name: "Samsung",
  category: "Mobile",
  price: 50000,
  stock: 10,
  createdAt: ISODate("2026-11-20")
})
```

**Expected Output:** `{ acknowledged: true, insertedId: ObjectId('...') }`

---

## Step 4: Insert Multiple Products (`insertMany`)

```js
db.products.insertMany([
  {
    name: "iPhone",
    category: "Mobile",
    price: 80000,
    stock: 5,
    createdAt: ISODate("2026-11-21")
  },
  {
    name: "Dell",
    category: "Laptop",
    price: 60000,
    stock: 8,
    createdAt: ISODate("2023-10-10")
  }
])
```

*(Optional check to show all 3 products before deleting:)*
```js
db.products.find()
```

---

## Step 5: Delete Products Created on or Before 2024 (`deleteMany`)

```js
db.products.deleteMany({
  createdAt: { $lte: ISODate("2024-12-31") }
})
```

**Expected Output:** `{ acknowledged: true, deletedCount: 1 }` (`Dell` from `2023-10-10` is deleted).

*(Tip: If any record has a time on Dec 31, 2024, use `ISODate("2024-12-31T23:59:59.999Z")`.)*

---

## Step 6: Search for Mobile Phones (`find`)

```js
db.products.find({ category: "Mobile" })
```

**Expected Output:** Displays the 2 remaining Mobile documents (`Samsung` and `iPhone`).

---

## Step 7: Verify Databases & Collections (To Show Examiner)

```js
show dbs
show collections
db.products.find()
```
