# Q15 – Clinic Appointment Booking REST API (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q15
- **Question Title:** RESTful API Integration Using MongoDB (Multi-Specialty Clinic)
- **Short Description:** Build a web-based multi-specialty clinic appointment booking system with Express.js, MongoDB, and a simple frontend allowing users to view available doctors, book appointments, and cancel appointments.
- **Technologies Used:** Node.js, Express.js, MongoDB (`mongodb`), CORS (`cors`), `dotenv`, HTML & Vanilla JavaScript (Fetch API).

## B. Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **MongoDB Community Server** running locally (`mongodb://127.0.0.1:27017`)
- **Web Browser** (to interact with the frontend UI)
- **Postman** or `curl` (optional, for testing endpoints directly)

## C. Dependencies and Installation Commands

Dependencies in `package.json`:
- `express`
- `mongodb`
- `cors`
- `dotenv`

```bash
cd Q15
npm install
```

## D. Step-by-Step Execution

1. Ensure MongoDB is running locally.
2. Navigate to `Q15`, install dependencies, and start the backend server (which also serves the frontend at `/`):

```bash
cd Q15
npm install
npm start
```

*(Optional: copy `.env.example` to `.env` to change `PORT`, `MONGO_URI`, or `DB_NAME`. Default port is `5002`.)*

3. **Open in Browser:** Visit `http://localhost:5002` to view doctors, book an appointment, and cancel appointments from the UI.
4. **Automated API Test (Terminal 2):**

```bash
cd Q15
npm test
```

### REST API Endpoints

- `GET http://localhost:5002/doctors` — Retrieve all available doctors (4 sample specialists are auto-seeded on first run)
- `GET http://localhost:5002/appointments` — Retrieve all booked appointments
- `POST http://localhost:5002/appointments` — Book a new appointment:
  ```json
  {
    "patientName": "Rahul Sharma",
    "patientPhone": "9876543210",
    "doctorId": "<doctor_object_id>",
    "appointmentDate": "2026-12-10",
    "reason": "Routine checkup"
  }
  ```
- `DELETE http://localhost:5002/appointments/:id` — Cancel an appointment by MongoDB `_id`

## E. Expected Output

**Terminal 1 (`npm start`):**
```text
Seeded sample doctor records into 'doctors' collection.
Connected to MongoDB successfully.
Clinic Appointment API running at http://localhost:5002
```

**Browser (`http://localhost:5002`):**
- Lists 4 seeded doctors (Cardiology, Orthopedics, Dermatology, Pediatrics).
- Submitting the booking form adds the appointment to MongoDB and updates the **Booked Appointments** table.
- Clicking **Cancel** removes the appointment via `DELETE /appointments/:id`.

## F. Common Errors and Solutions

1. **`400 Invalid doctorId format` or `Invalid appointment ID format`**
   - **Cause:** The ID passed is not a valid 24-character MongoDB `ObjectId`.
   - **Solution:** Copy an actual `_id` returned by `GET /doctors` or `GET /appointments`.

2. **`MongoServerSelectionError: connect ECONNREFUSED 127.0.0.1:27017`**
   - **Cause:** MongoDB service is not running.
   - **Solution:** Start MongoDB before starting the server.

3. **Port 5002 already in use**
   - **Cause:** Another process is using port `5002`.
   - **Solution:** Set `PORT=5012` in `.env`.
