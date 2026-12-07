const fs = require("fs");

// Write file
fs.writeFileSync("data.txt", "Hello Node.js");

// Append data
fs.appendFileSync("data.txt", "\nWelcome");

// Read file
let data = fs.readFileSync("data.txt", "utf8");
console.log(data);

// Delete file
fs.unlinkSync("data.txt");
console.log("File Deleted");
