// Q9: Synchronous File Operations using Node.js 'fs' module

const fs = require("fs");
const path = require("path");

// Define the file path inside the Q9 directory
const filePath = path.join(__dirname, "data.txt");

try {
  // 1. Create and write data to data.txt synchronously
  fs.writeFileSync(
    filePath,
    "Hello! This is the initial content written synchronously.\n",
    "utf8"
  );
  console.log("1. File 'data.txt' created and initial data written.");

  // 2. Append additional content to the same file synchronously
  fs.appendFileSync(
    filePath,
    "This line was appended synchronously using fs.appendFileSync().\n",
    "utf8"
  );
  console.log("2. Additional content appended to 'data.txt'.");

  // 3. Read the content of the file and display it in the console synchronously
  const fileContent = fs.readFileSync(filePath, "utf8");
  console.log("3. Content of 'data.txt':");
  console.log("----------------------------------------");
  console.log(fileContent.trim());
  console.log("----------------------------------------");

  // 4. Delete the file after reading synchronously
  fs.unlinkSync(filePath);
  console.log("4. File 'data.txt' deleted successfully.");
} catch (error) {
  console.error("An error occurred during synchronous file operations:", error.message);
}
