const doctorsList = document.getElementById("doctorsList");
const doctorSelect = document.getElementById("doctorSelect");
const bookingForm = document.getElementById("bookingForm");
const appointmentsTableBody = document.getElementById("appointmentsTableBody");
const statusMessage = document.getElementById("statusMessage");

async function loadDoctors() {
  const response = await fetch("/doctors");
  const doctors = await response.json();

  doctorsList.innerHTML = "";
  doctorSelect.innerHTML = "";

  doctors.forEach((doc) => {
    const li = document.createElement("li");
    li.textContent = `${doc.name} — ${doc.specialty} (${doc.availableDays}, ${doc.timing})`;
    doctorsList.appendChild(li);

    const option = document.createElement("option");
    option.value = doc._id;
    option.textContent = `${doc.name} (${doc.specialty})`;
    doctorSelect.appendChild(option);
  });
}

async function loadAppointments() {
  const response = await fetch("/appointments");
  const appointments = await response.json();

  appointmentsTableBody.innerHTML = "";

  if (appointments.length === 0) {
    const row = document.createElement("tr");
    row.innerHTML = `<td colspan="6">No appointments booked yet.</td>`;
    appointmentsTableBody.appendChild(row);
    return;
  }

  appointments.forEach((appt) => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${appt.patientName} (${appt.patientPhone})</td>
      <td>${appt.doctorName}</td>
      <td>${appt.specialty}</td>
      <td>${appt.appointmentDate}</td>
      <td>${appt.reason}</td>
      <td><button type="button" data-id="${appt._id}">Cancel</button></td>
    `;

    row.querySelector("button").addEventListener("click", async () => {
      await cancelAppointment(appt._id);
    });

    appointmentsTableBody.appendChild(row);
  });
}

async function cancelAppointment(id) {
  const response = await fetch(`/appointments/${id}`, { method: "DELETE" });
  const data = await response.json();
  statusMessage.textContent = data.message || data.error;
  await loadAppointments();
}

bookingForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const payload = {
    doctorId: doctorSelect.value,
    patientName: document.getElementById("patientName").value,
    patientPhone: document.getElementById("patientPhone").value,
    appointmentDate: document.getElementById("appointmentDate").value,
    reason: document.getElementById("reason").value,
  };

  const response = await fetch("/appointments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = await response.json();
  statusMessage.textContent = data.message || data.error;

  if (response.ok) {
    bookingForm.reset();
    await loadAppointments();
  }
});

loadDoctors();
loadAppointments();
