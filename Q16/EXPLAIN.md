# Q16 – University Student Management CRUD (Detailed Explanation)

## A. Objective

Develop a backend database system in Express.js and MongoDB for managing university student records in a `students` collection (`studentId`, `name`, `email`, `course`, `year`, `isEnrolled`), enforcing unique `studentId` and `email` constraints and supporting filtering by `course` or `year`.

## B. Concepts Used

- **MongoDB Unique Indexes:** Creating unique indexes on both `studentId` and `email` to guarantee no two students share an ID or email.
- **Query String Filtering (`req.query`):** Dynamically building a MongoDB filter object from optional `?course=...` and `?year=...` query parameters.
- **Type & Input Validation:** Checking `typeof isEnrolled === "boolean"` and ensuring `year` is a positive number.
- **RESTful CRUD Endpoints:** Clean separation of Create (`POST`), Read (`GET`), Update (`PUT`), and Delete (`DELETE`).

## C. Folder and File Structure

- `server.js`: Express app, MongoDB connection, unique indexes, validation, and all 6 CRUD/filter routes.
- `testCrud.js`: Automated verification script (`npm test`).
- `package.json`: Dependencies (`express`, `mongodb`, `dotenv`) and scripts.
- `.env.example` & `.gitignore`: Configuration template and ignore rules.

## D. Complete Code Explanation

### 1. Enforcing Dual Unique Constraints (`server.js`)

```js
await studentsCollection.createIndex({ studentId: 1 }, { unique: true });
await studentsCollection.createIndex({ email: 1 }, { unique: true });
```

- **What it does:** Ensures uniqueness on both `studentId` and `email` at the database level. Duplicate inserts or email updates return error code `11000`, mapped to HTTP `409 Conflict`.

### 2. Fetching All or Filtering by Course / Year (`GET /students`)

```js
const { course, year } = req.query;
const filter = {};
if (course) filter.course = String(course).trim();
if (year !== undefined) {
  const numericYear = Number(year);
  if (Number.isNaN(numericYear)) {
    return res.status(400).json({ error: "year query parameter must be a number." });
  }
  filter.year = numericYear;
}
const students = await studentsCollection.find(filter).toArray();
```

- **How it works:** If no query parameters are passed, `filter` is `{}` so all students are returned. If `?course=B.Tech CS` or `?year=2` is passed, `filter` narrows the MongoDB query dynamically.

### 3. Updating & Deleting by `studentId`

- `PUT /students/:studentId` validates fields (`email`, `course`, `isEnrolled`, `name`, `year`) and uses `$set` in `updateOne({ studentId }, { $set: updates })`.
- `DELETE /students/:studentId` uses `deleteOne({ studentId })`.

## E. Execution Flow

`Client Request` → `Express Route` → `Input Validation` → `MongoDB studentsCollection` → `Unique Index Check` → `JSON Response`.

## F. Important Functions and Syntax

- `createIndex({ field: 1 }, { unique: true })`: Creates a unique constraint.
- `req.query`: Reads URL query parameters (`?course=...&year=...`).
- `req.params.studentId`: Reads URL path parameters (`/students/:studentId`).
- `updateOne({ studentId }, { $set: updates })`: Updates specific student fields.

## G. Expected Output

All 6 CRUD and filter operations succeed; duplicate `studentId` or `email` returns HTTP `409`.

## H. Practical Examination Viva Questions

1. **How do you enforce uniqueness on two separate fields (`studentId` and `email`) in MongoDB?**
   - Create a separate unique index on each field using `createIndex({ studentId: 1 }, { unique: true })` and `createIndex({ email: 1 }, { unique: true })`.
2. **What is the difference between `req.params` and `req.query` in Express?**
   - `req.params` reads path segments like `/students/:studentId`; `req.query` reads query strings like `/students?course=MCA&year=1`.
3. **Why do we convert `year` with `Number(year)` before querying MongoDB?**
   - Query parameters arrive as strings (`"1"`), whereas `year` is stored as a `Number` (`1`) in MongoDB; types must match in `find()`.
4. **Why normalize `email` using `.toLowerCase()`?**
   - So `User@Uni.edu` and `user@uni.edu` are treated consistently as the same email address.
5. **What happens if `PUT /students/:studentId` tries to change `email` to one already used by another student?**
   - MongoDB throws duplicate key error `11000`, and the route returns HTTP `409 Conflict`.

## I. Important Points to Remember

- `req.query` values are always strings—convert numeric fields with `Number()`.
- Check both `studentId` and `email` uniqueness via indexes and handle error code `11000`.
- Validate `typeof isEnrolled === "boolean"` when expecting a boolean.
