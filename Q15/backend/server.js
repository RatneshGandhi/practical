// Q15: Multi-Specialty Clinic Appointment Booking REST API

require("dotenv").config();
const path = require("path");
const express = require("express");
const cors = require("cors");
const { MongoClient, ObjectId } = require("mongodb");

const app = express();
app.use(cors());
app.use(express.json());

// Serve the simple frontend files
app.use(express.static(path.join(__dirname, "../frontend")));

const PORT = process.env.PORT || 5002;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017";
const DB_NAME = process.env.DB_NAME || "clinic_db";

let doctorsCollection;
let appointmentsCollection;

const sampleDoctors = [
  {
    name: "Dr. Meera Iyer",
    specialty: "Cardiology",
    availableDays: "Mon, Wed, Fri",
    timing: "10:00 AM - 2:00 PM",
  },
  {
    name: "Dr. Rajesh Khanna",
    specialty: "Orthopedics",
    availableDays: "Tue, Thu, Sat",
    timing: "11:00 AM - 4:00 PM",
  },
  {
    name: "Dr. Sneha Deshmukh",
    specialty: "Dermatology",
    availableDays: "Mon - Fri",
    timing: "9:30 AM - 1:30 PM",
  },
  {
    name: "Dr. Kabir Verma",
    specialty: "Pediatrics",
    availableDays: "Mon - Sat",
    timing: "4:00 PM - 8:00 PM",
  },
];

async function connectAndSeed() {
  const client = new MongoClient(MONGO_URI);
  await client.connect();
  const db = client.db(DB_NAME);

  doctorsCollection = db.collection("doctors");
  appointmentsCollection = db.collection("appointments");

  // Seed sample doctors if the collection is empty
  const doctorCount = await doctorsCollection.countDocuments();
  if (doctorCount === 0) {
    await doctorsCollection.insertMany(sampleDoctors);
    console.log("Seeded sample doctor records into 'doctors' collection.");
  }

  console.log("Connected to MongoDB successfully.");
}

// 1. GET /doctors - View all available doctors
app.get("/doctors", async (req, res) => {
  try {
    const doctors = await doctorsCollection.find({}).toArray();
    res.json(doctors);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 2. GET /appointments - View all booked appointments
app.get("/appointments", async (req, res) => {
  try {
    const appointments = await appointmentsCollection
      .find({})
      .sort({ createdAt: -1 })
      .toArray();
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 3. POST /appointments - Book a new appointment
app.post("/appointments", async (req, res) => {
  try {
    const { patientName, patientPhone, doctorId, appointmentDate, reason } =
      req.body;

    if (!patientName || !patientPhone || !doctorId || !appointmentDate) {
      return res.status(400).json({
        error:
          "patientName, patientPhone, doctorId, and appointmentDate are required.",
      });
    }

    if (!ObjectId.isValid(doctorId)) {
      return res.status(400).json({ error: "Invalid doctorId format." });
    }

    const doctor = await doctorsCollection.findOne({
      _id: new ObjectId(doctorId),
    });

    if (!doctor) {
      return res.status(404).json({ error: "Selected doctor not found." });
    }

    const newAppointment = {
      patientName: String(patientName).trim(),
      patientPhone: String(patientPhone).trim(),
      doctorId: doctor._id,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      appointmentDate: String(appointmentDate).trim(),
      reason: reason ? String(reason).trim() : "General Consultation",
      status: "Booked",
      createdAt: new Date(),
    };

    const result = await appointmentsCollection.insertOne(newAppointment);
    res.status(201).json({
      message: "Appointment booked successfully.",
      appointment: { _id: result.insertedId, ...newAppointment },
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// 4. DELETE /appointments/:id - Cancel an appointment
app.delete("/appointments/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!ObjectId.isValid(id)) {
      return res.status(400).json({ error: "Invalid appointment ID format." });
    }

    const result = await appointmentsCollection.deleteOne({
      _id: new ObjectId(id),
    });

    if (result.deletedCount === 0) {
      return res.status(404).json({ error: "Appointment not found." });
    }

    res.json({ message: "Appointment cancelled successfully." });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

connectAndSeed()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Clinic Appointment API running at http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to start Clinic server:", error.message);
    process.exit(1);
  });
