// Q10: Asynchronous File Operations using Node.js 'fs/promises'

const fs = require("fs/promises");
const path = require("path");

// Define the file path inside the Q10 directory
const filePath = path.join(__dirname, "data.txt");

async function performAsyncFileOperations() {
  try {
    // 1. Create and write data to data.txt asynchronously
    await fs.writeFile(
      filePath,
      "Hello! This is the initial content written asynchronously.\n",
      "utf8"
    );
    console.log("1. File 'data.txt' created and initial data written.");

    // 2. Append additional content to the same file asynchronously
    await fs.appendFile(
      filePath,
      "This line was appended asynchronously using fs.promises.appendFile().\n",
      "utf8"
    );
    console.log("2. Additional content appended to 'data.txt'.");

    // 3. Read the file content and display it in the console asynchronously
    const fileContent = await fs.readFile(filePath, "utf8");
    console.log("3. Content of 'data.txt':");
    console.log("----------------------------------------");
    console.log(fileContent.trim());
    console.log("----------------------------------------");

    // 4. Delete the file after reading asynchronously
    await fs.unlink(filePath);
    console.log("4. File 'data.txt' deleted successfully.");
  } catch (error) {
    console.error("An error occurred during asynchronous file operations:", error.message);
  }
}

performAsyncFileOperations();
