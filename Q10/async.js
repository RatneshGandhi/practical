const fs = require("fs");

// Write file
fs.writeFile("data.txt", "Hello Node.js", () => {
  // Append data
  fs.appendFile("data.txt", "\nWelcome", () => {
    // Read file
    fs.readFile("data.txt", "utf8", (err, data) => {
      console.log(data);

      // Delete file
      fs.unlink("data.txt", () => {
        console.log("File Deleted");
      });
    });
  });
});
