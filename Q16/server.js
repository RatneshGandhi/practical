// Q16: University Student Management CRUD using Express and MongoDB Node.js Driver

require("dotenv").config();
const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 5003;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "university_db";

let studentsCollection;

async function connectDatabase() {
  const client = new MongoClient(MONGO_URI);
  await client.connect();
  const db = client.db(DB_NAME);
  studentsCollection = db.collection("students");

  // Enforce unique constraints on studentId and email
  await studentsCollection.createIndex({ studentId: 1 }, { unique: true });
  await studentsCollection.createIndex({ email: 1 }, { unique: true });
  console.log("Connected to MongoDB and ensured unique indexes on studentId & email.");
}

// 1. CREATE: Add a new student
app.post("/students", async (req, res) => {
  try {
    const { studentId, name, email, course, year, isEnrolled } = req.body;

    if (
      !studentId ||
      !name ||
      !email ||
      !course ||
      year === undefined ||
      typeof isEnrolled !== "boolean"
    ) {
      return res.status(400).json({
        error:
          "Required fields: studentId, name, email, course, year (Number), isEnrolled (Boolean).",
      });
    }

    const numericYear = Number(year);
    if (Number.isNaN(numericYear) || numericYear < 1) {
      return res.status(400).json({ error: "year must be a valid positive number." });
    }

    const studentDoc = {
      studentId: String(studentId).trim(),
      name: String(name).trim(),
      email: String(email).trim().toLowerCase(),
      course: String(course).trim(),
      year: numericYear,
      isEnrolled,
    };

    const result = await studentsCollection.insertOne(studentDoc);
    res.status(201).json({
      message: "Student record created successfully.",
      insertedId: result.insertedId,
      student: studentDoc,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        error: "Duplicate studentId or email. Both must be unique.",
      });
    }
    res.status(500).json({ error: error.message });
  }
});

// 2 & 4. READ ALL or FILTER BY COURSE / YEAR:
// Examples: GET /students, GET /students?course=B.Tech CS, GET /students?year=2
app.get("/students", async (req, res) => {
  try {
    const { course, year } = req.query;
    const filter = {};

    if (course) {
      filter.course = String(course).trim();
    }
    if (year !== undefined) {
      const numericYear = Number(year);
      if (Number.isNaN(numericYear)) {
        return res.status(400).json({ error: "year query parameter must be a number." });
      }
      filter.year = numericYear;
    }

    const students = await studentsCollection.find(filter).toArray();
    res.json(students);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. READ ONE: Fetch a student record by studentId
app.get("/students/:studentId", async (req, res) => {
  try {
    const student = await studentsCollection.findOne({
      studentId: req.params.studentId,
    });
    if (!student) {
      return res.status(404).json({ error: "Student not found." });
    }
    res.json(student);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 5. UPDATE: Modify email, course, or isEnrolled (and optional name/year) using studentId
app.put("/students/:studentId", async (req, res) => {
  try {
    const { name, email, course, year, isEnrolled } = req.body;
    const updates = {};

    if (name !== undefined) updates.name = String(name).trim();
    if (email !== undefined) updates.email = String(email).trim().toLowerCase();
    if (course !== undefined) updates.course = String(course).trim();
    if (year !== undefined) {
      const numericYear = Number(year);
      if (Number.isNaN(numericYear) || numericYear < 1) {
        return res.status(400).json({ error: "year must be a valid positive number." });
      }
      updates.year = numericYear;
    }
    if (isEnrolled !== undefined) {
      if (typeof isEnrolled !== "boolean") {
        return res.status(400).json({ error: "isEnrolled must be a boolean." });
      }
      updates.isEnrolled = isEnrolled;
    }

    if (Object.keys(updates).length === 0) {
      return res
        .status(400)
        .json({ error: "Provide at least one field to update." });
    }

    const result = await studentsCollection.updateOne(
      { studentId: req.params.studentId },
      { $set: updates }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: "Student not found." });
    }

    const updatedStudent = await studentsCollection.findOne({
      studentId: req.params.studentId,
    });
    res.json({
      message: "Student record updated successfully.",
      student: updatedStudent,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        error: "Another student already uses that email.",
      });
    }
    res.status(500).json({ error: error.message });
  }
});

// 6. DELETE: Remove a student record by studentId
app.delete("/students/:studentId", async (req, res) => {
  try {
    const result = await studentsCollection.deleteOne({
      studentId: req.params.studentId,
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Student not found." });
    }

    res.json({ message: "Student record deleted successfully." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

connectDatabase()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`University Student API running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to start University server:", error.message);
    process.exit(1);
  });
