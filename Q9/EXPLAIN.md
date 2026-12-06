# Q9 – Synchronous File Operations (Detailed Explanation)

## A. Objective

Implement a Node.js program using the built-in `fs` (File System) module to perform four file operations **synchronously** in strict order:
1. Create and write initial text to `data.txt`.
2. Append additional text to `data.txt`.
3. Read the complete file content and display it in the console.
4. Delete `data.txt` after reading.

## B. Concepts Used

- **Node.js `fs` Module:** Built-in module for interacting with the file system (create, read, update, delete files).
- **Synchronous Operations:** Blocking methods ending with `Sync` (e.g., `writeFileSync`). Each operation finishes completely before the next line of code runs.
- **`path.join(__dirname, "data.txt")`:** Safely builds an OS-independent absolute file path inside the current script's directory.
- **Error Handling (`try...catch`):** Catches runtime file errors such as permission issues or missing files.

## C. Folder and File Structure

- `syncFileOps.js`: Main Node.js script executing all four synchronous file operations.
- `package.json`: Project metadata with `"start": "node syncFileOps.js"`.
- `START.md`: Installation and execution guide.
- `EXPLAIN.md`: Detailed beginner-friendly explanation.

## D. Complete Code Explanation

### 1. Importing Required Modules & Defining the Path

```js
const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "data.txt");
```

- **What it does:** Loads the built-in `fs` and `path` modules and constructs the full path to `data.txt` inside `Q9/`.
- **Why it is used:** Using `__dirname` ensures `data.txt` is always created inside `Q9/` regardless of which directory the user runs `node` from.

### 2. Writing Initial Content (`fs.writeFileSync`)

```js
fs.writeFileSync(
  filePath,
  "Hello! This is the initial content written synchronously.\n",
  "utf8"
);
```

- **What it does:** Creates `data.txt` (or overwrites it if it exists) and writes the string encoded in UTF-8.
- **How it works:** Blocks execution until the OS finishes writing to disk.

### 3. Appending Content (`fs.appendFileSync`)

```js
fs.appendFileSync(
  filePath,
  "This line was appended synchronously using fs.appendFileSync().\n",
  "utf8"
);
```

- **What it does:** Adds a second line at the end of `data.txt` without erasing existing content.

### 4. Reading Content (`fs.readFileSync`)

```js
const fileContent = fs.readFileSync(filePath, "utf8");
console.log(fileContent.trim());
```

- **What it does:** Reads the entire file into memory as a string (`"utf8"`) and prints it to the console. Without `"utf8"`, `readFileSync` returns a raw `Buffer`.

### 5. Deleting the File (`fs.unlinkSync`)

```js
fs.unlinkSync(filePath);
```

- **What it does:** Permanently removes `data.txt` from the folder once reading is complete.

## E. Execution Flow

`Start Script` → `writeFileSync(data.txt)` → `appendFileSync(data.txt)` → `readFileSync(data.txt)` → `Print to Console` → `unlinkSync(data.txt)` → `Exit`.

## F. Important Functions and Syntax

- `fs.writeFileSync(path, data, encoding)`: Synchronously writes data to a file.
- `fs.appendFileSync(path, data, encoding)`: Synchronously appends data to a file.
- `fs.readFileSync(path, encoding)`: Synchronously reads file content.
- `fs.unlinkSync(path)`: Synchronously deletes a file.

## G. Expected Output

Console prints steps 1 through 4, displaying both the written and appended lines before confirming `data.txt` has been deleted.

## H. Practical Examination Viva Questions

1. **What does synchronous mean in Node.js?**
   - Synchronous code runs sequentially and blocks further execution until the current operation completes.
2. **What is the difference between `fs.writeFileSync` and `fs.appendFileSync`?**
   - `writeFileSync` creates a new file or overwrites existing content, whereas `appendFileSync` adds content to the end of the file.
3. **Why do we pass `"utf8"` to `fs.readFileSync`?**
   - To receive a readable string instead of a binary `Buffer` object.
4. **Which `fs` method deletes a file synchronously?**
   - `fs.unlinkSync(filePath)`.
5. **Why is `path.join(__dirname, "data.txt")` better than passing `"data.txt"` directly?**
   - It guarantees the file is created in the script's directory regardless of the current working directory.
6. **When should you avoid synchronous `fs` methods?**
   - Inside high-traffic web servers (like Express routes), because blocking the event loop freezes requests for other users.

## I. Important Points to Remember

- Synchronous `fs` methods always end with `Sync`.
- Always wrap synchronous file operations in `try...catch`.
- Specify `"utf8"` when reading text files.
- `unlinkSync` removes files, not directories (`rmdirSync` / `rmSync` are for directories).
