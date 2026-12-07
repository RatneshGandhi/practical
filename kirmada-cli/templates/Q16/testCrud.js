// Verification script for Q16 University Student Management CRUD API
// Make sure 'npm start' is running before executing 'npm test'

const BASE_URL = process.env.BASE_URL || "http://localhost:5003";

async function runTests() {
  console.log("=== Testing Q16 University Student CRUD API ===");

  // Cleanup any leftover test records
  await fetch(`${BASE_URL}/students/STU-101`, { method: "DELETE" });
  await fetch(`${BASE_URL}/students/STU-102`, { method: "DELETE" });

  // 1. Create two students
  const s1Res = await fetch(`${BASE_URL}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      studentId: "STU-101",
      name: "Aarav Joshi",
      email: "aarav.joshi@university.edu",
      course: "B.Tech CS",
      year: 2,
      isEnrolled: true,
    }),
  });
  console.log("1a. Create STU-101:", s1Res.status, (await s1Res.json()).message);

  const s2Res = await fetch(`${BASE_URL}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      studentId: "STU-102",
      name: "Diya Menon",
      email: "diya.menon@university.edu",
      course: "MCA",
      year: 1,
      isEnrolled: true,
    }),
  });
  console.log("1b. Create STU-102:", s2Res.status, (await s2Res.json()).message);

  // Verify unique constraint
  const dupRes = await fetch(`${BASE_URL}/students`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      studentId: "STU-101",
      name: "Duplicate",
      email: "dup@university.edu",
      course: "B.Tech CS",
      year: 2,
      isEnrolled: true,
    }),
  });
  console.log("    Duplicate studentId status:", dupRes.status, await dupRes.json());

  // 2. Fetch all students
  const allRes = await fetch(`${BASE_URL}/students`);
  console.log("2. Fetch all count:", (await allRes.json()).length);

  // 3. Fetch by studentId
  const oneRes = await fetch(`${BASE_URL}/students/STU-101`);
  console.log("3. Fetch STU-101:", oneRes.status, (await oneRes.json()).name);

  // 4. Fetch by course or year
  const courseRes = await fetch(
    `${BASE_URL}/students?course=${encodeURIComponent("B.Tech CS")}`
  );
  console.log("4a. Filter course=B.Tech CS count:", (await courseRes.json()).length);

  const yearRes = await fetch(`${BASE_URL}/students?year=1`);
  console.log("4b. Filter year=1 count:", (await yearRes.json()).length);

  // 5. Update email, course, and isEnrolled
  const updateRes = await fetch(`${BASE_URL}/students/STU-101`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      email: "aarav.j@university.edu",
      course: "B.Tech AI",
      isEnrolled: false,
    }),
  });
  console.log("5. Update STU-101:", updateRes.status, await updateRes.json());

  // 6. Delete students
  const del1 = await fetch(`${BASE_URL}/students/STU-101`, { method: "DELETE" });
  const del2 = await fetch(`${BASE_URL}/students/STU-102`, { method: "DELETE" });
  console.log("6. Delete STU-101:", del1.status, "Delete STU-102:", del2.status);
}

runTests().catch((err) => {
  console.error("Test failed:", err.message);
  process.exit(1);
});
