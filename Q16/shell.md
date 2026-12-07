# Q16 – MongoDB Shell (`mongosh`) Step-by-Step Practical Guide

## Objective
Develop a university student management database (`UniversityDB`) using `mongosh` with CRUD operations on the `students` collection (`studentId` unique, `name`, `email` unique, `course`, `year`, `isEnrolled`).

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
use UniversityDB
```

---

## Step 3: Make `studentId` and `email` Unique

```js
db.students.createIndex({ studentId: 1 }, { unique: true })
db.students.createIndex({ email: 1 }, { unique: true })
```

---

## Step 4: Create – Insert One Student (`insertOne`)

```js
db.students.insertOne({
  studentId: "101",
  name: "Ayush",
  email: "ayush@gmail.com",
  course: "IT",
  year: 3,
  isEnrolled: true
})
```

---

## Step 5: Create – Insert Multiple Students (`insertMany`)

```js
db.students.insertMany([
  {
    studentId: "102",
    name: "Rahul",
    email: "rahul@gmail.com",
    course: "CS",
    year: 2,
    isEnrolled: true
  },
  {
    studentId: "103",
    name: "Rohan",
    email: "rohan@gmail.com",
    course: "IT",
    year: 3,
    isEnrolled: false
  }
])
```

---

## Step 6: Read Operations (`find` & `findOne`)

**Fetch all students:**
```js
db.students.find()
```

**Fetch a single student by `studentId`:**
```js
db.students.findOne({ studentId: "101" })
```

**Fetch students by `course`:**
```js
db.students.find({ course: "IT" })
```

**Fetch students by `year`:**
```js
db.students.find({ year: 3 })
```

---

## Step 7: Update – Modify `email`, `course`, or `isEnrolled` by `studentId`

```js
db.students.updateOne(
  { studentId: "101" },
  { $set: { email: "new@gmail.com", course: "CS", isEnrolled: false } }
)
```

*(Verify update:)*
```js
db.students.findOne({ studentId: "101" })
```

---

## Step 8: Delete – Remove Student by `studentId`

```js
db.students.deleteOne({ studentId: "101" })
```

**Expected Output:** `{ acknowledged: true, deletedCount: 1 }`

*(Verify remaining students:)*
```js
db.students.find()
```
