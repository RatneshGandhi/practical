// Verification script for Q14 Bookstore CRUD API
// Make sure 'npm start' is running before executing 'npm test'

const BASE_URL = process.env.BASE_URL || "http://localhost:5001";

async function runTests() {
  const sampleIsbn = "978-0132350884";

  console.log("=== Testing Q14 Bookstore CRUD API ===");

  // Cleanup in case a previous test left this ISBN behind
  await fetch(`${BASE_URL}/books/${sampleIsbn}`, { method: "DELETE" });

  // 1. Create a book
  const createRes = await fetch(`${BASE_URL}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: "Clean Code",
      author: "Robert C. Martin",
      isbn: sampleIsbn,
      publishedYear: 2008,
      genre: "Software Engineering",
      price: 42.5,
    }),
  });
  console.log("1. Create status:", createRes.status, await createRes.json());

  // Verify duplicate ISBN fails with 409
  const dupRes = await fetch(`${BASE_URL}/books`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      title: "Duplicate Book",
      author: "Test",
      isbn: sampleIsbn,
      publishedYear: 2020,
      genre: "Tech",
      price: 10,
    }),
  });
  console.log("   Duplicate ISBN status:", dupRes.status, await dupRes.json());

  // 2. Read all books
  const allRes = await fetch(`${BASE_URL}/books`);
  console.log("2. Read all status:", allRes.status, "Count:", (await allRes.json()).length);

  // 3. Read single book by ISBN
  const oneRes = await fetch(`${BASE_URL}/books/${sampleIsbn}`);
  console.log("3. Read by ISBN status:", oneRes.status, await oneRes.json());

  // 4. Update price and genre using ISBN
  const updateRes = await fetch(`${BASE_URL}/books/${sampleIsbn}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ price: 39.99, genre: "Programming Best Practices" }),
  });
  console.log("4. Update status:", updateRes.status, await updateRes.json());

  // 5. Delete book by ISBN
  const deleteRes = await fetch(`${BASE_URL}/books/${sampleIsbn}`, {
    method: "DELETE",
  });
  console.log("5. Delete status:", deleteRes.status, await deleteRes.json());
}

runTests().catch((err) => {
  console.error("Test failed:", err.message);
  process.exit(1);
});
