# Q16 – University Student Management CRUD (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q16
- **Question Title:** MongoDB University Student Management CRUD
- **Short Description:** Build a backend database system in Express.js and MongoDB for managing university student records (`studentId`, `name`, `email`, `course`, `year`, `isEnrolled`) with unique constraints on `studentId` and `email`, plus course/year filtering.
- **Technologies Used:** Node.js, Express.js, MongoDB (`mongodb`), `dotenv`.

## B. Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **MongoDB Community Server** running locally (`mongodb://127.0.0.1:27017`)
- **Postman** or `curl` (optional; an automated `npm test` script is included)

## C. Dependencies and Installation Commands

Dependencies in `package.json`:
- `express`
- `mongodb`
- `dotenv`

```bash
cd Q16
npm install
```

## D. Step-by-Step Execution

1. Ensure MongoDB is running locally.
2. Open **Terminal 1** in `Q16`, install dependencies, and start the server:

```bash
cd Q16
npm install
npm start
```

*(Optional: copy `.env.example` to `.env` to change `PORT`, `MONGO_URI`, or `DB_NAME`. Default port is `5003`.)*

3. Open **Terminal 2** in `Q16` and run the CRUD verification script:

```bash
cd Q16
npm test
```

### API Endpoints

- **Add Student:** `POST http://localhost:5003/students`
  ```json
  {
    "studentId": "STU-101",
    "name": "Aarav Joshi",
    "email": "aarav.joshi@university.edu",
    "course": "B.Tech CS",
    "year": 2,
    "isEnrolled": true
  }
  ```
- **Fetch All Students:** `GET http://localhost:5003/students`
- **Filter by Course or Year:**
  - `GET http://localhost:5003/students?course=B.Tech%20CS`
  - `GET http://localhost:5003/students?year=2`
- **Fetch by `studentId`:** `GET http://localhost:5003/students/STU-101`
- **Update Student by `studentId`:** `PUT http://localhost:5003/students/STU-101`
  ```json
  {
    "email": "aarav.j@university.edu",
    "course": "B.Tech AI",
    "isEnrolled": false
  }
  ```
- **Delete Student by `studentId`:** `DELETE http://localhost:5003/students/STU-101`

## E. Expected Output

**Terminal 1 (`npm start`):**
```text
Connected to MongoDB and ensured unique indexes on studentId & email.
University Student API running at http://localhost:5003
```

**Terminal 2 (`npm test`):**
- Inserts `STU-101` and `STU-102` (`201`), rejects duplicate `studentId` (`409`), lists all students, fetches `STU-101` by ID, filters by `course` and `year`, updates `email`/`course`/`isEnrolled`, and deletes both test records (`200`).

## F. Common Errors and Solutions

1. **`409 Conflict: Duplicate studentId or email. Both must be unique.`**
   - **Cause:** Inserting a student whose `studentId` or `email` already exists.
   - **Solution:** Provide unique values for both `studentId` and `email`.

2. **`400 Bad Request: Required fields: studentId, name, email, course, year (Number), isEnrolled (Boolean).`**
   - **Cause:** Missing field or `isEnrolled` sent as a string (`"true"`) instead of boolean (`true`).
   - **Solution:** Send `isEnrolled` as a JSON boolean (`true` or `false`) and `year` as a positive number.

3. **`MongoServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017`**
   - **Cause:** MongoDB server is not running.
   - **Solution:** Start MongoDB before launching `npm start`.
