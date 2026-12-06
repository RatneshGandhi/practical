# Q10 – Asynchronous File Operations (Detailed Explanation)

## A. Objective

Perform the same four file operations as Q9 (**write**, **append**, **read**, **delete** on `data.txt`), using **asynchronous** non-blocking `fs` methods executed strictly in sequence via nested callbacks.

## B. Concepts Used

- **Asynchronous Programming:** Non-blocking I/O operations that run in the background without blocking Node.js's event loop.
- **Callback Functions:** Functions passed as arguments to `fs.writeFile`, `fs.appendFile`, `fs.readFile`, and `fs.unlink` that execute once each disk operation finishes.
- **Sequential Execution via Callbacks:** Nesting each step inside the previous callback guarantees write → append → read → delete order.

## C. Folder and File Structure

- `async.js`: Main script using asynchronous `fs` callbacks.
- `package.json`: Metadata and `"start": "node async.js"` script.
- `START.md`: Installation and execution guide.
- `EXPLAIN.md`: Detailed explanation.

## D. Complete Code Explanation

```js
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
```

1. `fs.writeFile` creates `data.txt` asynchronously and invokes its callback when done.
2. Inside that callback, `fs.appendFile` adds `"\nWelcome"`.
3. Inside `appendFile`'s callback, `fs.readFile` reads `data.txt` as UTF-8 and prints `data`.
4. Inside `readFile`'s callback, `fs.unlink` deletes `data.txt` and logs `"File Deleted"`.

## E. Execution Flow

`fs.writeFile()` → `callback -> fs.appendFile()` → `callback -> fs.readFile()` → `console.log(data) -> fs.unlink()` → `console.log("File Deleted")`.

## F. Important Functions and Syntax

- `fs.writeFile(path, data, callback)`
- `fs.appendFile(path, data, callback)`
- `fs.readFile(path, "utf8", (err, data) => ...)`
- `fs.unlink(path, callback)`

## G. Expected Output

```text
Hello Node.js
Welcome
File Deleted
```

## H. Practical Examination Viva Questions

1. **What is the difference between synchronous and asynchronous file operations?**
   - Synchronous methods block execution until finished; asynchronous methods are non-blocking and notify completion via callbacks or Promises.
2. **Why did we nest `appendFile`, `readFile`, and `unlink` inside callbacks?**
   - Because asynchronous calls do not wait for each other; nesting guarantees they run in the exact required order.
3. **What are the parameters of `fs.readFile`'s callback `(err, data)`?**
   - `err` holds any error (or `null` if successful), and `data` holds the file contents (error-first callback pattern).
4. **What is "callback hell" and how can it be avoided in larger programs?**
   - Deeply nested callbacks; it can be avoided using `fs.promises` with `async/await`.
5. **Which `fs` method deletes a file asynchronously?**
   - `fs.unlink()`.

## I. Important Points to Remember

- Asynchronous `fs` methods do not end in `Sync`.
- Always nest dependent async steps (or use `async/await`) when execution order matters.
- `fs.readFile` uses an error-first callback `(err, data)`.
