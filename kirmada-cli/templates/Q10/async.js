const fs = require("fs/promises");

async function run() {
  // Write file
  await fs.writeFile("data.txt", "Hello Node.js");

  // Append data
  await fs.appendFile("data.txt", "\nWelcome");

  // Read file
  const data = await fs.readFile("data.txt", "utf8");
  console.log(data);

  // Delete file
  await fs.unlink("data.txt");
  console.log("File Deleted");
}

run();
