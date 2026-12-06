// Verification script for Q15 Clinic Appointment Booking REST API
// Make sure 'npm start' is running before executing 'npm test'

const BASE_URL = process.env.BASE_URL || "http://localhost:5002";

async function runTests() {
  console.log("=== Testing Q15 Clinic Appointment API ===");

  // 1. Fetch available doctors
  const doctorsRes = await fetch(`${BASE_URL}/doctors`);
  const doctors = await doctorsRes.json();
  console.log("1. GET /doctors status:", doctorsRes.status, "Count:", doctors.length);

  if (doctors.length === 0) {
    throw new Error("Expected seeded doctors to exist.");
  }

  // 2. Book an appointment
  const bookRes = await fetch(`${BASE_URL}/appointments`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      patientName: "Rahul Sharma",
      patientPhone: "9876543210",
      doctorId: doctors[0]._id,
      appointmentDate: "2026-12-10",
      reason: "Routine checkup",
    }),
  });
  const bookData = await bookRes.json();
  console.log("2. POST /appointments status:", bookRes.status, bookData.message);

  // 3. View booked appointments
  const listRes = await fetch(`${BASE_URL}/appointments`);
  const appointments = await listRes.json();
  console.log("3. GET /appointments status:", listRes.status, "Count:", appointments.length);

  // 4. Cancel the booked appointment
  const cancelRes = await fetch(
    `${BASE_URL}/appointments/${bookData.appointment._id}`,
    { method: "DELETE" }
  );
  console.log("4. DELETE /appointments/:id status:", cancelRes.status, await cancelRes.json());
}

runTests().catch((err) => {
  console.error("Test failed:", err.message);
  process.exit(1);
});
