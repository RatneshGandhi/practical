# Q10 – Asynchronous File Operations (Detailed Explanation)

## A. Objective

Perform the same four file operations as Q9 (**create/write**, **append**, **read**, **delete** on `data.txt`), but using **asynchronous** non-blocking methods while ensuring they run strictly in the correct sequence.

## B. Concepts Used

- **Asynchronous Programming:** Non-blocking I/O operations that allow Node.js's event loop to continue handling other tasks while waiting for disk operations.
- **`fs/promises` Module:** Promise-based API for Node.js file system operations.
- **`async` / `await`:** Modern JavaScript syntax that lets asynchronous Promise calls be written cleanly in sequential order without deeply nested callbacks ("callback hell").
- **`try...catch` Error Handling:** Captures rejected promises cleanly.

## C. Folder and File Structure

- `asyncFileOps.js`: Main asynchronous Node.js script.
- `package.json`: Metadata and `"start"` script.
- `START.md`: Installation and execution guide.
- `EXPLAIN.md`: Detailed explanation.

## D. Complete Code Explanation

### 1. Importing `fs/promises` and `path`

```js
const fs = require("fs/promises");
const path = require("path");
const filePath = path.join(__dirname, "data.txt");
```

- **What it does:** Imports the Promise-based `fs` API and creates the path to `data.txt`.

### 2. Sequential Asynchronous Function

```js
async function performAsyncFileOperations() {
  try {
    await fs.writeFile(
      filePath,
      "Hello! This is the initial content written asynchronously.\n",
      "utf8"
    );
    await fs.appendFile(
      filePath,
      "This line was appended asynchronously using fs.promises.appendFile().\n",
      "utf8"
    );
    const fileContent = await fs.readFile(filePath, "utf8");
    console.log(fileContent.trim());
    await fs.unlink(filePath);
  } catch (error) {
    console.error("An error occurred during asynchronous file operations:", error.message);
  }
}
```

- **How it works:** Each `await` pauses `performAsyncFileOperations()` (without blocking the Node.js event loop) until the returned Promise resolves. This guarantees `appendFile` runs only after `writeFile`, `readFile` runs only after `appendFile`, and `unlink` runs only after `readFile`.

## E. Execution Flow

`Call performAsyncFileOperations()` → `await fs.writeFile()` → `await fs.appendFile()` → `await fs.readFile()` → `Console Output` → `await fs.unlink()` → `Complete`.

## F. Important Functions and Syntax

- `fs.writeFile(path, data, encoding)`: Returns a Promise that resolves once data is written.
- `fs.appendFile(path, data, encoding)`: Returns a Promise that resolves once data is appended.
- `fs.readFile(path, encoding)`: Returns a Promise resolving to the file contents.
- `fs.unlink(path)`: Returns a Promise that resolves once the file is deleted.

## G. Expected Output

Logs each of the 4 steps in order, prints the combined two-line content of `data.txt`, and confirms deletion.

## H. Practical Examination Viva Questions

1. **What is the difference between synchronous and asynchronous file operations?**
   - Synchronous operations block the main thread until finished; asynchronous operations are non-blocking and use callbacks or Promises.
2. **Why do we use `await` with `fs/promises`?**
   - To guarantee sequential order (write → append → read → delete) without callback nesting.
3. **What happens if we remove `await` before `fs.writeFile`?**
   - `fs.readFile` or `fs.unlink` may execute before `data.txt` is written, causing an `ENOENT` error or incomplete read.
4. **How are errors handled in `async/await`?**
   - Using a `try...catch` block around the `await` calls.
5. **What are the three ways to perform async file operations in Node.js?**
   - Callback-based `fs` methods, `fs/promises` with `.then()/.catch()`, and `fs/promises` with `async/await`.

## I. Important Points to Remember

- Asynchronous `fs` methods are preferred in real-world servers so the event loop stays responsive.
- `fs/promises` avoids callback hell.
- Always handle errors with `try...catch`.
