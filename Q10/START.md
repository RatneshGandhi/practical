# Q10 – Asynchronous File Operations (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q10
- **Question Title:** Asynchronous File Operations in Node.js
- **Short Description:** Create and write `"Hello Node.js"` to `data.txt`, append `"\nWelcome"`, read and display the content in the console, and delete `data.txt` sequentially using `fs/promises` with `async` / `await`.
- **Technologies Used:** Node.js (built-in `fs/promises` module).

## B. Prerequisites

- **Node.js** (v18 or higher recommended)
- **VS Code** or any terminal

> Note: External npm packages are not required because this program only uses the built-in `fs/promises` module.

## C. Dependencies and Installation Commands

No third-party dependencies are required. Verify Node.js is installed:

```bash
node -v
```

## D. Step-by-Step Execution

1. Open a terminal and navigate to `Q10`:

```bash
cd Q10
```

2. Run `async.js` (or `npm start`):

```bash
node async.js
```

## E. Expected Output

```text
Hello Node.js
Welcome
File Deleted
```

## F. Common Errors and Solutions

1. **Out-of-order execution / `ENOENT` error**
   - **Cause:** Calling `fs.writeFile`, `fs.appendFile`, `fs.readFile`, and `fs.unlink` without `await` causes later operations to run before earlier ones finish.
   - **Solution:** Keep `await` before every `fs.*` call inside the `async` function.

2. **`SyntaxError: await is only valid in async functions`**
   - **Cause:** Using `await` outside an `async` function.
   - **Solution:** Ensure the function is declared with `async function run()`.

3. **Wrong working directory**
   - **Cause:** Running `node async.js` outside `Q10/`.
   - **Solution:** Run `cd Q10` first.
