# Q11 – Readable and Writable Streams (Detailed Explanation)

## A. Objective

Create a Node.js script (`stream.js`) that reads data from `input.txt` using a **Readable Stream** (`fs.createReadStream()`) and writes the streamed data into `output.txt` using a **Writable Stream** (`fs.createWriteStream()`).

## B. Concepts Used

- **Streams in Node.js:** Read or write data sequentially in small chunks instead of loading an entire large file into memory at once.
- **Readable Stream (`fs.createReadStream`):** Streams data out of `input.txt`.
- **Writable Stream (`fs.createWriteStream`):** Streams data into `output.txt`.
- **`pipe()` Method:** Connects the readable stream directly to the writable stream and handles flow control automatically.
- **`finish` Event:** Fires on the writable stream once all data has been flushed to `output.txt`.

## C. Folder and File Structure

- `stream.js`: Main script piping `input.txt` into `output.txt`.
- `input.txt`: Sample multi-line input file.
- `output.txt`: Output file generated when running `stream.js`.
- `package.json`: Metadata with `"start": "node stream.js"`.
- `START.md`: Installation and execution guide.
- `EXPLAIN.md`: Detailed explanation.

## D. Complete Code Explanation

```js
const fs = require("fs");

let read = fs.createReadStream("input.txt");
let write = fs.createWriteStream("output.txt");

read.pipe(write);

write.on("finish", () => {
  console.log("File Copied Successfully");
});
```

1. `fs.createReadStream("input.txt")` opens a readable stream on `input.txt`.
2. `fs.createWriteStream("output.txt")` opens a writable stream to `output.txt`.
3. `read.pipe(write)` transfers chunks from `read` to `write` automatically.
4. `write.on("finish", ...)` prints `"File Copied Successfully"` once all streamed bytes are written to `output.txt`.

## E. Execution Flow

`createReadStream("input.txt")` → `pipe() sends chunks to createWriteStream("output.txt")` → `write emits "finish"` → `console.log("File Copied Successfully")`.

## F. Important Functions and Syntax

- `fs.createReadStream("input.txt")`
- `fs.createWriteStream("output.txt")`
- `read.pipe(write)`
- `write.on("finish", callback)`

## G. Expected Output

Prints `"File Copied Successfully"` and creates `output.txt` matching `input.txt`.

## H. Practical Examination Viva Questions

1. **Why use streams instead of `fs.readFile` for large files?**
   - `fs.readFile` loads the entire file into RAM at once, whereas streams process small chunks, keeping memory usage low.
2. **What are the four types of streams in Node.js?**
   - Readable, Writable, Duplex, and Transform.
3. **What does `read.pipe(write)` do?**
   - It connects the readable stream to the writable stream and manages backpressure automatically.
4. **When does the `"finish"` event fire?**
   - After `stream.end()` is called and all buffered data has been written to the destination file.
5. **What is backpressure in streams?**
   - When the reader produces data faster than the writer can write it; `.pipe()` pauses reading until the writer catches up.

## I. Important Points to Remember

- Run `node stream.js` from inside the `Q11/` folder so `"input.txt"` resolves cleanly.
- `.pipe()` connects a Readable Stream to a Writable Stream in one line.
- `"finish"` confirms the write stream has completed.
