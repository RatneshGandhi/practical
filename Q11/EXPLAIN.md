# Q11 – Readable and Writable Streams (Detailed Explanation)

## A. Objective

Create a Node.js script that reads data from a large file (`input.txt`) chunk by chunk using a **Readable Stream** (`createReadStream()`) and writes that data into `output.txt` using a **Writable Stream** (`createWriteStream()`), handling stream errors properly.

## B. Concepts Used

- **Streams in Node.js:** Objects that read or write data sequentially in small chunks instead of loading an entire large file into RAM at once.
- **Readable Stream (`fs.createReadStream`):** Emits `'data'`, `'end'`, and `'error'` events while reading data piece by piece.
- **Writable Stream (`fs.createWriteStream`):** Writes chunks to a destination file and emits `'finish'` and `'error'` events.
- **`pipe()` Method:** Automatically connects a Readable Stream to a Writable Stream and handles backpressure (slow writer vs. fast reader).
- **`highWaterMark`:** Maximum buffer size (in bytes/characters) for each chunk read (set to `16 * 1024` = 16 KB here to demonstrate chunking clearly).

## C. Folder and File Structure

- `streamCopy.js`: Main script creating the streams and piping `input.txt` to `output.txt`.
- `input.txt`: Sample multi-line file (~102 KB) used as input.
- `output.txt`: Generated destination file created when the script runs.
- `package.json`: Metadata and `"start"` script.
- `START.md`: Installation and execution guide.
- `EXPLAIN.md`: Detailed explanation.

## D. Complete Code Explanation

### 1. Creating the Readable and Writable Streams

```js
const readableStream = fs.createReadStream(inputFilePath, {
  encoding: "utf8",
  highWaterMark: 16 * 1024,
});

const writableStream = fs.createWriteStream(outputFilePath, {
  encoding: "utf8",
});
```

- **What it does:** Opens `input.txt` for chunked reading (16 KB per chunk) and `output.txt` for chunked writing.
- **Why it is used:** Prevents memory overflow when working with large files (hundreds of MBs or GBs).

### 2. Listening to Stream Events and Handling Errors

```js
readableStream.on("data", (chunk) => {
  chunkCount += 1;
  console.log(`Reading chunk #${chunkCount} (${chunk.length} characters)...`);
});

readableStream.on("error", (error) => {
  console.error("Error reading input.txt:", error.message);
});

writableStream.on("error", (error) => {
  console.error("Error writing output.txt:", error.message);
});

writableStream.on("finish", () => {
  console.log(`Stream completed! Total chunks processed: ${chunkCount}`);
});
```

- **How it works:** Every time a 16 KB chunk arrives, `'data'` fires and increments `chunkCount`. If reading or writing fails, `'error'` prevents an unhandled crash. When writing finishes, `'finish'` confirms completion.

### 3. Piping Data

```js
readableStream.pipe(writableStream);
```

- **What it does:** Connects `readableStream` directly to `writableStream`, automatically writing each chunk and closing `writableStream` when `readableStream` ends.

## E. Execution Flow

`createReadStream(input.txt)` → `Emit 'data' chunk` → `pipe() to createWriteStream(output.txt)` → `Repeat until EOF` → `Emit 'finish'` → `Complete`.

## F. Important Functions and Syntax

- `fs.createReadStream(path, options)`: Creates a Readable Stream.
- `fs.createWriteStream(path, options)`: Creates a Writable Stream.
- `readable.pipe(writable)`: Pipes data from source stream to destination stream.
- `.on("error", callback)`: Handles stream errors safely.

## G. Expected Output

The console logs 7 chunks processed, and `output.txt` contains an identical copy of `input.txt`.

## H. Practical Examination Viva Questions

1. **Why use streams instead of `fs.readFile` for large files?**
   - `fs.readFile` loads the entire file into memory at once, whereas streams process small chunks, keeping memory usage low.
2. **What are the four types of streams in Node.js?**
   - Readable, Writable, Duplex, and Transform.
3. **What does `readableStream.pipe(writableStream)` do?**
   - It forwards chunks from the readable stream to the writable stream and manages backpressure automatically.
4. **What is backpressure in streams?**
   - When the readable source produces data faster than the writable destination can write it; `.pipe()` pauses reading until the writer catches up.
5. **What is the difference between `'end'` and `'finish'` events?**
   - `'end'` fires on a Readable Stream when no more data is left to read; `'finish'` fires on a Writable Stream when all data has been flushed to the underlying file.

## I. Important Points to Remember

- Always attach `'error'` listeners to both `readableStream` and `writableStream`.
- `highWaterMark` controls chunk size (default is 64 KB for `fs.createReadStream`).
- `.pipe()` returns the destination stream, allowing chaining (e.g., compression).
