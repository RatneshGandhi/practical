# Q10 – Asynchronous File Operations (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q10
- **Question Title:** Asynchronous File Operations in Node.js
- **Short Description:** Create and write data to `data.txt`, append additional content, read and display the file contents, and delete the file using asynchronous `fs/promises` methods executed in sequence.
- **Technologies Used:** Node.js (built-in `fs/promises` and `path` modules).

## B. Prerequisites

- **Node.js** (v18 or higher recommended)
- **VS Code** or any code editor / terminal

> Note: External npm packages are not required because this program only uses built-in Node.js modules.

## C. Dependencies and Installation Commands

No third-party dependencies are required.

Verify Node.js is installed:

```bash
node -v
```

## D. Step-by-Step Execution

1. Open a terminal and move into the `Q10` folder:

```bash
cd Q10
```

2. Run the script:

```bash
node asyncFileOps.js
```

## E. Expected Output

When executed successfully, the console prints:

```text
1. File 'data.txt' created and initial data written.
2. Additional content appended to 'data.txt'.
3. Content of 'data.txt':
----------------------------------------
Hello! This is the initial content written asynchronously.
This line was appended asynchronously using fs.promises.appendFile().
----------------------------------------
4. File 'data.txt' deleted successfully.
```

## F. Common Errors and Solutions

1. **Out-of-order execution / `ENOENT` error**
   - **Cause:** Calling asynchronous functions without `await` or callbacks causes `readFile`/`unlink` to run before `writeFile` finishes.
   - **Solution:** Always `await` each promise inside an `async` function.

2. **`node` command not found**
   - **Cause:** Node.js is missing from `PATH`.
   - **Solution:** Install Node.js LTS and reopen the terminal.

3. **Wrong working directory**
   - **Cause:** Running `node asyncFileOps.js` from outside `Q10/`.
   - **Solution:** Run `cd Q10` first.
