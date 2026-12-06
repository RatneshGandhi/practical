# Q9 – Synchronous File Operations (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q9
- **Question Title:** Synchronous File Operations in Node.js
- **Short Description:** Create and write data to `data.txt`, append additional content, read and print the file contents to the console, and delete the file using synchronous `fs` methods.
- **Technologies Used:** Node.js (built-in `fs` and `path` modules).

## B. Prerequisites

- **Node.js** (v18 or higher recommended)
- **VS Code** or any code editor / terminal

> Note: External npm packages are not required because this program only uses built-in Node.js modules.

## C. Dependencies and Installation Commands

No third-party dependencies are needed. Only Node.js is required.

Verify Node.js is installed:

```bash
node -v
```

## D. Step-by-Step Execution

1. Open your terminal and navigate to the `Q9` folder:

```bash
cd Q9
```

2. Run the script using Node.js (or `npm start`):

```bash
node syncFileOps.js
```

## E. Expected Output

When the program executes successfully, the following output appears in the terminal:

```text
1. File 'data.txt' created and initial data written.
2. Additional content appended to 'data.txt'.
3. Content of 'data.txt':
----------------------------------------
Hello! This is the initial content written synchronously.
This line was appended synchronously using fs.appendFileSync().
----------------------------------------
4. File 'data.txt' deleted successfully.
```

Because `data.txt` is deleted in step 4, no leftover `data.txt` file remains in `Q9/` after execution.

## F. Common Errors and Solutions

1. **`node` is not recognized as an internal or external command**
   - **Cause:** Node.js is not installed or not added to system `PATH`.
   - **Solution:** Install Node.js LTS from https://nodejs.org and restart the terminal.

2. **`ENOENT: no such file or directory`**
   - **Cause:** Trying to read or delete `data.txt` before creating it, or running from a read-only location.
   - **Solution:** Ensure the write step succeeds first and you have write permissions in `Q9/`.

3. **`Error: Cannot find module '.../syncFileOps.js'`**
   - **Cause:** Running the command outside the `Q9` folder.
   - **Solution:** Make sure you run `cd Q9` before `node syncFileOps.js`.
