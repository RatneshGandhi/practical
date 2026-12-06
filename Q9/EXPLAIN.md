# Q9 – Synchronous File Operations (Detailed Explanation)

## A. Objective

Perform four file operations **synchronously** using Node.js `fs` methods:
1. Create and write `"Hello Node.js"` to `data.txt`.
2. Append `"\nWelcome"` to `data.txt`.
3. Read `data.txt` and print its contents in the console.
4. Delete `data.txt` after reading.

## B. Concepts Used

- **Node.js `fs` Module:** Built-in File System module for reading, writing, appending, and deleting files.
- **Synchronous Operations:** Blocking methods ending in `Sync` (`writeFileSync`, `appendFileSync`, `readFileSync`, `unlinkSync`) that complete one after another in order.
- **UTF-8 Encoding:** Converts file bytes into a readable string when reading.

## C. Folder and File Structure

- `sync.js`: Main script executing all four synchronous file operations.
- `package.json`: Metadata with `"start": "node sync.js"`.
- `START.md`: Installation and execution guide.
- `EXPLAIN.md`: Detailed beginner-friendly explanation.

## D. Complete Code Explanation

```js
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
```

1. `fs.writeFileSync("data.txt", "Hello Node.js")` creates `data.txt` and writes `"Hello Node.js"`.
2. `fs.appendFileSync("data.txt", "\nWelcome")` adds a newline and `"Welcome"` to the end of `data.txt`.
3. `fs.readFileSync("data.txt", "utf8")` reads the entire file as a UTF-8 string and `console.log(data)` prints it.
4. `fs.unlinkSync("data.txt")` deletes `data.txt` and prints `"File Deleted"`.

## E. Execution Flow

`writeFileSync("data.txt")` → `appendFileSync("data.txt")` → `readFileSync("data.txt", "utf8")` → `console.log(data)` → `unlinkSync("data.txt")` → `console.log("File Deleted")`.

## F. Important Functions and Syntax

- `fs.writeFileSync(path, data)`: Synchronously writes data to a file.
- `fs.appendFileSync(path, data)`: Synchronously appends data to a file.
- `fs.readFileSync(path, "utf8")`: Synchronously reads text from a file.
- `fs.unlinkSync(path)`: Synchronously deletes a file.

## G. Expected Output

```text
Hello Node.js
Welcome
File Deleted
```

## H. Practical Examination Viva Questions

1. **What does synchronous mean in Node.js?**
   - Synchronous code executes sequentially and blocks further lines until the current file operation finishes.
2. **What is the difference between `fs.writeFileSync` and `fs.appendFileSync`?**
   - `writeFileSync` creates or overwrites the file; `appendFileSync` adds data to the end without erasing existing content.
3. **Why pass `"utf8"` to `fs.readFileSync`?**
   - To return a readable string instead of a raw `Buffer`.
4. **Which method deletes a file synchronously?**
   - `fs.unlinkSync("data.txt")`.
5. **What happens if you run `fs.readFileSync("data.txt", "utf8")` after `fs.unlinkSync("data.txt")`?**
   - It throws an `ENOENT` error because the file no longer exists.

## I. Important Points to Remember

- Synchronous methods always end with `Sync`.
- Always pass `"utf8"` when reading text files.
- `unlinkSync` deletes files.
