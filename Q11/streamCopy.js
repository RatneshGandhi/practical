// Q11: Readable and Writable Streams in Node.js

const fs = require("fs");
const path = require("path");

const inputFilePath = path.join(__dirname, "input.txt");
const outputFilePath = path.join(__dirname, "output.txt");

// Create a readable stream from input.txt (using smaller highWaterMark to demonstrate chunking)
const readableStream = fs.createReadStream(inputFilePath, {
  encoding: "utf8",
  highWaterMark: 16 * 1024, // 16 KB per chunk
});

// Create a writable stream to output.txt
const writableStream = fs.createWriteStream(outputFilePath, {
  encoding: "utf8",
});

let chunkCount = 0;

// Listen to 'data' event to observe chunks being read
readableStream.on("data", (chunk) => {
  chunkCount += 1;
  console.log(`Reading chunk #${chunkCount} (${chunk.length} characters)...`);
});

// Handle errors on the readable stream
readableStream.on("error", (error) => {
  console.error("Error reading input.txt:", error.message);
});

// Handle errors on the writable stream
writableStream.on("error", (error) => {
  console.error("Error writing output.txt:", error.message);
});

// Listen for 'finish' event when all data has been flushed to output.txt
writableStream.on("finish", () => {
  console.log(`Stream completed! Total chunks processed: ${chunkCount}`);
  console.log(`Data successfully copied from 'input.txt' to 'output.txt'.`);
});

// Pipe data from readableStream directly into writableStream
readableStream.pipe(writableStream);
