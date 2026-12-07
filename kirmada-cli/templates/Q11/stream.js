const fs = require("fs");

let read = fs.createReadStream("input.txt");
let write = fs.createWriteStream("output.txt");

read.pipe(write);

write.on("finish", () => {
  console.log("File Copied Successfully");
});
