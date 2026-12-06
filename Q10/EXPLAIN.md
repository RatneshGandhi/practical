# Q10 – Asynchronous File Operations (Detailed Explanation)

## A. Objective

Perform the same four file operations as Q9 (**write**, **append**, **read**, **delete** on `data.txt`), using **asynchronous** non-blocking methods (`fs/promises`) executed strictly in sequence with `async` and `await`.

## B. Concepts Used

- **Asynchronous Programming:** Non-blocking I/O operations that do not block Node.js's event loop while waiting on disk operations.
- **`fs/promises` Module:** Built-in Promise-based File System API in Node.js.
- **`async` / `await`:** Lets Promise-based asynchronous code run cleanly line by line in sequential order without nested callbacks.

## C. Folder and File Structure

- `async.js`: Main script using `fs/promises` with `async` / `await`.
- `package.json`: Metadata and `"start": "node async.js"` script.
- `START.md`: Installation and execution guide.
- `EXPLAIN.md`: Detailed explanation.

## D. Complete Code Explanation

```js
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
```

1. `await fs.writeFile("data.txt", "Hello Node.js")` creates `data.txt` asynchronously and waits for completion.
2. `await fs.appendFile("data.txt", "\nWelcome")` appends `"\nWelcome"` after writing finishes.
3. `await fs.readFile("data.txt", "utf8")` reads the file content as a UTF-8 string and prints it.
4. `await fs.unlink("data.txt")` deletes `data.txt` and logs `"File Deleted"`.

## E. Execution Flow

`run()` → `await fs.writeFile()` → `await fs.appendFile()` → `await fs.readFile()` → `console.log(data)` → `await fs.unlink()` → `console.log("File Deleted")`.

## F. Important Functions and Syntax

- `const fs = require("fs/promises")`
- `async function run() { ... }`
- `await fs.writeFile(path, data)`
- `await fs.appendFile(path, data)`
- `await fs.readFile(path, "utf8")`
- `await fs.unlink(path)`

## G. Expected Output

```text
Hello Node.js
Welcome
File Deleted
```

## H. Practical Examination Viva Questions

1. **What is the difference between synchronous and asynchronous file operations?**
   - Synchronous methods block execution until finished; asynchronous methods are non-blocking and return Promises or use callbacks.
2. **Why do we use `fs/promises` with `async/await` instead of nested callbacks?**
   - It avoids callback nesting ("callback hell"), makes code easier to read, and still guarantees sequential order.
3. **What happens if you omit `await` before `fs.writeFile`?**
   - `fs.readFile` or `fs.unlink` could run before `data.txt` is written, causing an `ENOENT` error or missing content.
4. **What does `fs.readFile("data.txt", "utf8")` return when imported from `fs/promises`?**
   - A Promise that resolves to the file's text string.
5. **Which `fs/promises` method deletes a file?**
   - `fs.unlink()`.

## I. Important Points to Remember

- `await` can only be used inside an `async` function (or ES module top-level).
- `require("fs/promises")` returns Promise-based methods without `Sync`.
- Always `await` each step when order matters (write → append → read → delete).
