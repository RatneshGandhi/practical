# Q15 – Clinic Appointment Booking REST API (Detailed Explanation)

## A. Objective

Build a web-based appointment booking system for a multi-specialty clinic using Express.js and MongoDB with a functional frontend so users can:
1. View available doctors.
2. Book appointments.
3. Cancel appointments.

## B. Concepts Used

- **RESTful API Architecture:** Resource-oriented endpoints (`/doctors`, `/appointments`) mapped to HTTP methods (`GET`, `POST`, `DELETE`).
- **MongoDB Multi-Collection Design:** Separating `doctors` and `appointments` collections and linking them via `doctorId` (`ObjectId`).
- **Database Seeding:** Automatically inserting sample doctors if the `doctors` collection is empty so the app works immediately.
- **Input & `ObjectId` Validation:** Using `ObjectId.isValid()` and checking required fields before querying MongoDB.
- **Static Frontend Serving & Fetch API:** Express serves `frontend/index.html` and `frontend/app.js`, which call the REST API with `fetch()`.

## C. Folder and File Structure

- `backend/server.js`: Express server, MongoDB connection, automatic doctor seeding, and REST endpoints.
- `frontend/index.html`: Minimal web UI for listing doctors, booking form, and appointments table.
- `frontend/app.js`: Client-side `fetch()` calls to `/doctors` and `/appointments`.
- `testApi.js`: Automated API test script (`npm test`).
- `package.json`: Dependencies (`express`, `mongodb`, `cors`, `dotenv`).
- `.env.example` & `.gitignore`: Configuration template and ignore rules.

## D. Complete Code Explanation

### 1. Seeding Sample Doctors (`backend/server.js`)

```js
const doctorCount = await doctorsCollection.countDocuments();
if (doctorCount === 0) {
  await doctorsCollection.insertMany(sampleDoctors);
}
```

- **Why it is used:** Ensures the user immediately sees doctors when opening the app without needing to manually insert database records first.

### 2. Booking an Appointment (`POST /appointments`)

```js
if (!ObjectId.isValid(doctorId)) {
  return res.status(400).json({ error: "Invalid doctorId format." });
}
const doctor = await doctorsCollection.findOne({ _id: new ObjectId(doctorId) });
if (!doctor) {
  return res.status(404).json({ error: "Selected doctor not found." });
}
```

- **How it works:** Validates required fields and `doctorId`, looks up the doctor in `doctorsCollection`, and stores the appointment along with `doctorName` and `specialty` in `appointmentsCollection`.

### 3. Cancelling an Appointment (`DELETE /appointments/:id`)

Validates `ObjectId.isValid(id)` and runs `appointmentsCollection.deleteOne({ _id: new ObjectId(id) })`.

### 4. Frontend Integration (`frontend/app.js`)

- `loadDoctors()` calls `GET /doctors` to populate both the doctors list and `<select>` dropdown.
- `bookingForm` submits a `POST /appointments` JSON request and refreshes the table via `loadAppointments()`.
- Clicking **Cancel** sends `DELETE /appointments/:id` and reloads the table.

## E. Execution Flow

`Browser opens /` → `app.js fetches GET /doctors & GET /appointments` → `User submits booking form` → `POST /appointments inserts into MongoDB` → `User clicks Cancel` → `DELETE /appointments/:id removes record`.

## F. Important Functions and Syntax

- `ObjectId.isValid(id)`: Checks if a string is a valid 24-hex MongoDB ID.
- `new ObjectId(id)`: Converts a string ID to a MongoDB `ObjectId`.
- `express.static(...)`: Serves the `frontend/` folder directly from Express.

## G. Expected Output

4 doctors are displayed; booking creates a new appointment row immediately; cancelling removes the row from both the UI and MongoDB.

## H. Practical Examination Viva Questions

1. **Why do we validate `ObjectId.isValid(id)` before calling `new ObjectId(id)`?**
   - Passing an invalid string to `new ObjectId()` throws a `BSONError` exception; validating first lets us return a clean `400 Bad Request`.
2. **What are the two MongoDB collections used in this system?**
   - `doctors` and `appointments`.
3. **Why did we enable `cors()` in `server.js`?**
   - Cross-Origin Resource Sharing allows frontends hosted on a different port/origin to call our API safely.
4. **How does `POST /appointments` verify that the selected doctor exists?**
   - By querying `doctorsCollection.findOne({ _id: new ObjectId(doctorId) })` and returning `404` if not found.
5. **Which HTTP methods correspond to View, Book, and Cancel?**
   - View = `GET`, Book = `POST`, Cancel = `DELETE`.

## I. Important Points to Remember

- Always convert string IDs to `new ObjectId(id)` when querying `_id` in the native MongoDB driver.
- Seed sample data safely (`countDocuments() === 0`) to avoid duplicating seed records on restart.
- Return proper HTTP status codes (`201`, `400`, `404`, `500`).
