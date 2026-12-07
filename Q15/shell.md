# Q15 – Express + Mongoose + MongoDB Shell (`mongosh`) Practical Guide

## Objective
Build a web-based appointment booking system for a multi-specialty clinic (`ClinicDB`) using Express, Mongoose, and MongoDB, allowing users to view doctors and book or cancel appointments, and verify the stored records in `mongosh`.

---

## Step 1: Project Setup

Run these commands in your terminal:

```bash
mkdir clinic
cd clinic
npm init -y
npm install express mongoose
```

---

## Step 2: Create `server.js`

Create `server.js` inside `clinic/` with the following code:

```js
const express = require("express");
const mongoose = require("mongoose");
const app = express();

app.use(express.json());

// Connect MongoDB (replace with your Atlas URI if using MongoDB Atlas)
mongoose.connect("mongodb://127.0.0.1:27017/ClinicDB");

// Doctor schema
const Doctor = mongoose.model("Doctor", {
  name: String,
  specialty: String
});

// Appointment schema
const Appointment = mongoose.model("Appointment", {
  patient: String,
  doctor: String,
  date: String
});

// Add doctor
app.post("/doctors", async (req, res) => {
  const data = await Doctor.create(req.body);
  res.send(data);
});

// View doctors
app.get("/doctors", async (req, res) => {
  const data = await Doctor.find();
  res.send(data);
});

// Book appointment
app.post("/book", async (req, res) => {
  const data = await Appointment.create(req.body);
  res.send(data);
});

// Cancel appointment
app.delete("/cancel/:id", async (req, res) => {
  await Appointment.findByIdAndDelete(req.params.id);
  res.send("Appointment Cancelled");
});

// Start server
app.listen(3000, () => {
  console.log("Server Started");
});
```

*(If using MongoDB Atlas, replace `"mongodb://127.0.0.1:27017/ClinicDB"` with `"mongodb+srv://<username>:<password>@<cluster-url>/ClinicDB"`.)*

---

## Step 3: Start the Server

```bash
node server.js
```

**Expected Console Output:** `Server Started`

---

## Step 4: Test Endpoints in Postman

1. **Add Doctor — `POST http://localhost:3000/doctors`** (Body → raw → JSON):
   ```json
   {
     "name": "Dr Sharma",
     "specialty": "Heart"
   }
   ```

2. **View Doctors — `GET http://localhost:3000/doctors`**

3. **Book Appointment — `POST http://localhost:3000/book`** (Body → raw → JSON):
   ```json
   {
     "patient": "Ayush",
     "doctor": "Dr Sharma",
     "date": "2026-12-04"
   }
   ```

4. **Cancel Appointment — `DELETE http://localhost:3000/cancel/<appointment_id>`**
   *(Copy the `_id` returned when booking the appointment.)*

---

## Step 5: Verify Data in MongoDB Shell (`mongosh`)

Open another terminal and run `mongosh` (or `mongosh "your_atlas_uri"`):

```js
use ClinicDB
show collections
db.doctors.find()
db.appointments.find()
```
