# Full Stack Application Development – Practical Programs

## A. Project Overview

- **Project Title:** Full Stack Application Development – Practical Programs
- **Description:** Complete, examination-ready implementations and beginner-friendly documentation for all 16 college practical programs covering frontend development, server-side JavaScript, and NoSQL database operations.
- **Technologies Covered:** React.js (with Vite & React Router), Node.js (File System, Streams, Buffers), Express.js, and MongoDB (Official MongoDB Node.js Driver).
- **Total Number of Practical Questions:** 16 (`Q1` to `Q16`)
- **Purpose:** College practical examination preparation, hands-on revision, and viva readiness.

Every question lives in its own **independent** folder (`Q1` through `Q16`) with isolated dependencies, source code, an installation/execution guide (`START.md`), and a detailed code explanation with viva Q&As (`EXPLAIN.md`).

---

## B. Complete List of All 16 Questions

### React.js – Q1 to Q8

**Q1 – React Router Navigation**

Apply functional components and include navigation between Home, Register, and Registered Users pages using React Router.

**Q2 – Reusable Functional Components**

Use functional components for reusable UI elements like headers, footers, and navigation bars.

**Q3 – Student Registration Form**

Implement a form to add new student details (Name, Roll No, Department) and display the entered student records dynamically using a list component.

**Q4 – Task Management Using useState**

Design a functional component that uses `useState()` to manage a list of tasks.

**Q5 – Automatic Input Focus Using useRef**

Use `useRef()` to automatically focus the input box when the page loads.

**Q6 – Live Clock Using useEffect**

Use `useEffect()` to update the clock every second.

**Q7 – Fetch JSON Data**

Create a JSON file to store data and fetch it using a list component.

**Q8 – Props and Employee Cards**

Create a parent component (`App.js`) to hold employee data, pass data (Employee Name, ID, Department) to a child component (`Employee.js`) using props, and display at least three employee cards dynamically using the same reusable component.

---

### Node.js – Q9 to Q12

**Q9 – Synchronous File Operations**

Perform the following operations using synchronous methods:

1. Create and write data to a file named `data.txt`.
2. Append additional content to the same file.
3. Read the content of the file and display it in the console.
4. Delete the file after reading.

**Q10 – Asynchronous File Operations**

Perform the same four operations using asynchronous methods:

1. Create and write data to a file named `data.txt`.
2. Append additional content to the same file.
3. Read the file content and display it in the console.
4. Delete the file after reading.

**Q11 – Readable and Writable Streams**

Create a Node.js script using Readable and Writable Streams to:

1. Read data from a large file (`input.txt`).
2. Write the streamed data into another file (`output.txt`).

**Q12 – Buffer Operations**

Create a Node.js file named `bufferExample.js` and perform:

1. Create a Buffer from a string.
2. Display the Buffer content in raw, string, and JSON formats.
3. Create an empty Buffer of size 10 and fill it with a value.
4. Modify Buffer content using indexing.
5. Concatenate two Buffers and display the result.

---

### MongoDB – Q13 to Q16

**Q13 – MongoDB Inventory Management CRUD**

Build an inventory management database for a small electronics store. Insert a new product with fields like `name`, `category`, `price`, `stock`, and `createdAt` into the `products` collection. Delete products with `createdAt` date on or before 2024. Use `insertOne` and `insertMany`. Use the `find` method to search mobile phones from `products`.

**Q14 – MongoDB Bookstore CRUD**

Design and implement a simple backend system using MongoDB to manage data for a fictional Bookstore.

The system should support basic CRUD operations on the collection of `books`.

Each book should have the following fields:

- `title` (String)
- `author` (String)
- `isbn` (String, unique)
- `publishedYear` (Number)
- `genre` (String)
- `price` (Number)

Operations:

- **Create:** Insert a new book into the database.
- **Read:** Retrieve a list of all books, and retrieve a single book by its `isbn`.
- **Update:** Update book details (e.g., `price` or `genre`) using its `isbn`.
- **Delete:** Remove a book from the collection using its `isbn`.

**Q15 – RESTful API Integration Using MongoDB**

Build a web-based appointment booking system for a multi-specialty clinic.

The system must allow users to:

- View available doctors.
- Book or cancel appointments.

**Q16 – MongoDB University Student Management CRUD**

Develop a backend database system for a university to manage student records.

The system must support CRUD operations on a `students` collection in MongoDB.

Student fields:

- `studentId` (String, unique)
- `name` (String)
- `email` (String, unique)
- `course` (String)
- `year` (Number)
- `isEnrolled` (Boolean)

Operations:

- **Create:** Add a new student.
- **Read:** Fetch all student records, fetch a student record by `studentId`, and fetch all students enrolled in a particular `course` or `year`.
- **Update:** Modify student details such as `email`, `course`, or `isEnrolled` status using `studentId`.
- **Delete:** Remove a student record from the database by `studentId`.

---

## C. Direct Navigation to Each Question

| Question | Description | Source Code | Start Guide | Explanation |
|---|---|---|---|---|
| Q1 | React Router Navigation (Home, Register, Registered Users) | [Q1](./Q1/) | [START](./Q1/START.md) | [EXPLAIN](./Q1/EXPLAIN.md) |
| Q2 | Reusable Functional Components (Header, Navbar, Footer) | [Q2](./Q2/) | [START](./Q2/START.md) | [EXPLAIN](./Q2/EXPLAIN.md) |
| Q3 | Student Registration Form & Dynamic List | [Q3](./Q3/) | [START](./Q3/START.md) | [EXPLAIN](./Q3/EXPLAIN.md) |
| Q4 | Task Management Using `useState()` | [Q4](./Q4/) | [START](./Q4/START.md) | [EXPLAIN](./Q4/EXPLAIN.md) |
| Q5 | Automatic Input Focus Using `useRef()` | [Q5](./Q5/) | [START](./Q5/START.md) | [EXPLAIN](./Q5/EXPLAIN.md) |
| Q6 | Live Clock Using `useEffect()` & `clearInterval()` | [Q6](./Q6/) | [START](./Q6/START.md) | [EXPLAIN](./Q6/EXPLAIN.md) |
| Q7 | Fetch JSON Data Using a List Component | [Q7](./Q7/) | [START](./Q7/START.md) | [EXPLAIN](./Q7/EXPLAIN.md) |
| Q8 | Props and Reusable Employee Cards (`App.js` & `Employee.js`) | [Q8](./Q8/) | [START](./Q8/START.md) | [EXPLAIN](./Q8/EXPLAIN.md) |
| Q9 | Synchronous File Operations (`fs` Sync Methods) | [Q9](./Q9/) | [START](./Q9/START.md) | [EXPLAIN](./Q9/EXPLAIN.md) |
| Q10 | Asynchronous File Operations (`fs/promises`) | [Q10](./Q10/) | [START](./Q10/START.md) | [EXPLAIN](./Q10/EXPLAIN.md) |
| Q11 | Readable & Writable Streams (`input.txt` → `output.txt`) | [Q11](./Q11/) | [START](./Q11/START.md) | [EXPLAIN](./Q11/EXPLAIN.md) |
| Q12 | Buffer Operations (`bufferExample.js`) | [Q12](./Q12/) | [START](./Q12/START.md) | [EXPLAIN](./Q12/EXPLAIN.md) |
| Q13 | Inventory Management System (MongoDB CRUD) | [Q13](./Q13/) | [START](./Q13/START.md) | [EXPLAIN](./Q13/EXPLAIN.md) |
| Q14 | Bookstore CRUD Operations (Express + MongoDB) | [Q14](./Q14/) | [START](./Q14/START.md) | [EXPLAIN](./Q14/EXPLAIN.md) |
| Q15 | Clinic Appointment Booking REST API & UI (Express + MongoDB) | [Q15](./Q15/) | [START](./Q15/START.md) | [EXPLAIN](./Q15/EXPLAIN.md) |
| Q16 | University Student Management CRUD (Express + MongoDB) | [Q16](./Q16/) | [START](./Q16/START.md) | [EXPLAIN](./Q16/EXPLAIN.md) |

---

## D. Technologies and Prerequisites

### Mandatory Software

- **Node.js** (v18+ LTS recommended) — required for all 16 practicals
- **npm** (bundled with Node.js) — required for React (`Q1`–`Q8`) and MongoDB/Express (`Q13`–`Q16`)
- **MongoDB Community Server** (local `mongodb://127.0.0.1:27017` or MongoDB Atlas) — required for `Q13`–`Q16`
- **Modern Web Browser** (Chrome, Edge, Firefox) — required for `Q1`–`Q8` and `Q15`

### Optional Tools

- **VS Code** — recommended code editor
- **MongoDB Compass** or **`mongosh`** — helpful for inspecting MongoDB collections (`Q13`–`Q16`)
- **Postman** or **Thunder Client** — optional for manually testing REST API endpoints (`Q14`–`Q16`)

### Libraries Used

- **Frontend (`Q1`–`Q8`):** React.js (`react`, `react-dom`), React Router (`react-router-dom` in `Q1`, `Q2`), Vite (`vite`, `@vitejs/plugin-react`)
- **Node.js Core (`Q9`–`Q12`):** Built-in `fs`, `fs/promises`, `path`, and global `Buffer` (zero external packages)
- **Backend & Database (`Q13`–`Q16`):** Official MongoDB Node.js Driver (`mongodb`), Express.js (`express`), `dotenv`, and `cors` (`Q15`)

---

## E. General Execution Instructions

Each question folder (`Q1` through `Q16`) is completely **independent** and runs on its own.

1. **Clone the repository:**

```bash
git clone https://github.com/RatneshGandhi/practical.git
cd practical
```

2. **Enter a specific question folder** (for example, `Q1`):

```bash
cd Q1
```

3. **Open that question's `START.md`** to check exact prerequisites, environment variables (if any), and commands.
4. **Install dependencies** (for `Q1`–`Q8` and `Q13`–`Q16`; `Q9`–`Q12` need no external packages):

```bash
npm install
```

5. **Execute the program:**
   - **React (`Q1`–`Q8`):** `npm run dev`
   - **Node.js (`Q9`–`Q12`):** `node <filename>.js` (or `npm start`)
   - **MongoDB (`Q13`–`Q16`):** Start MongoDB, then run `npm start` (and `npm test` in a second terminal for `Q14`–`Q16`)
6. **Read `EXPLAIN.md`** inside the same folder to revise the code logic, execution flow, and viva questions.

---

## F. Complete Repository Structure

Every question folder contains its source code, `START.md`, and `EXPLAIN.md`. The root `README.md` serves as the main repository index.

```text
practical/
├── Q1/
│   ├── src/
│   │   ├── pages/ (Home.jsx, Register.jsx, RegisteredUsers.jsx)
│   │   ├── App.jsx, main.jsx, index.css
│   ├── index.html, package.json, vite.config.js, .gitignore
│   ├── START.md
│   └── EXPLAIN.md
├── Q2/
│   ├── src/
│   │   ├── components/ (Header.jsx, Navbar.jsx, Footer.jsx)
│   │   ├── App.jsx, main.jsx, index.css
│   ├── index.html, package.json, vite.config.js, .gitignore
│   ├── START.md
│   └── EXPLAIN.md
├── Q3/
│   ├── src/
│   │   ├── components/StudentList.jsx
│   │   ├── App.jsx, main.jsx, index.css
│   ├── index.html, package.json, vite.config.js, .gitignore
│   ├── START.md
│   └── EXPLAIN.md
├── Q4/
│   ├── src/ (App.jsx, main.jsx, index.css)
│   ├── index.html, package.json, vite.config.js, .gitignore
│   ├── START.md
│   └── EXPLAIN.md
├── Q5/
│   ├── src/ (App.jsx, main.jsx, index.css)
│   ├── index.html, package.json, vite.config.js, .gitignore
│   ├── START.md
│   └── EXPLAIN.md
├── Q6/
│   ├── src/ (App.jsx, main.jsx, index.css)
│   ├── index.html, package.json, vite.config.js, .gitignore
│   ├── START.md
│   └── EXPLAIN.md
├── Q7/
│   ├── public/data.json
│   ├── src/
│   │   ├── components/ItemList.jsx
│   │   ├── App.jsx, main.jsx, index.css
│   ├── index.html, package.json, vite.config.js, .gitignore
│   ├── START.md
│   └── EXPLAIN.md
├── Q8/
│   ├── src/ (App.js, Employee.js, main.js, index.css)
│   ├── index.html, package.json, vite.config.js, .gitignore
│   ├── START.md
│   └── EXPLAIN.md
├── Q9/
│   ├── syncFileOps.js, package.json
│   ├── START.md
│   └── EXPLAIN.md
├── Q10/
│   ├── asyncFileOps.js, package.json
│   ├── START.md
│   └── EXPLAIN.md
├── Q11/
│   ├── streamCopy.js, input.txt, package.json
│   ├── START.md
│   └── EXPLAIN.md
├── Q12/
│   ├── bufferExample.js, package.json
│   ├── START.md
│   └── EXPLAIN.md
├── Q13/
│   ├── inventory.js, package.json, .env.example, .gitignore
│   ├── START.md
│   └── EXPLAIN.md
├── Q14/
│   ├── server.js, testCrud.js, package.json, .env.example, .gitignore
│   ├── START.md
│   └── EXPLAIN.md
├── Q15/
│   ├── backend/server.js
│   ├── frontend/ (index.html, app.js)
│   ├── testApi.js, package.json, .env.example, .gitignore
│   ├── START.md
│   └── EXPLAIN.md
├── Q16/
│   ├── server.js, testCrud.js, package.json, .env.example, .gitignore
│   ├── START.md
│   └── EXPLAIN.md
├── .gitignore
└── README.md
```

---

## G. Learning and Examination Preparation

This repository is structured specifically for:

- **Full-Stack Practical Examination Preparation:** Clean, minimal implementations easy to understand and reproduce under exam time limits.
- **Understanding React Concepts:** Functional components, React Router, props, `useState`, `useEffect` (with cleanup), `useRef`, and fetching JSON data.
- **Practicing Node.js Core Modules:** Synchronous vs. asynchronous `fs` operations, Readable/Writable Streams, and binary `Buffer` manipulation.
- **Learning MongoDB CRUD & REST APIs:** Native MongoDB queries (`insertOne`, `insertMany`, `find`, `findOne`, `updateOne`, `deleteOne`, `deleteMany`, unique indexes) integrated with Express.js REST endpoints.
- **Practical Viva Readiness:** Every `EXPLAIN.md` includes step-by-step execution flows and 5+ curated viva questions with concise answers.
