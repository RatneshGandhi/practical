# Q9 – Synchronous File Operations (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q9
- **Question Title:** Synchronous File Operations in Node.js
- **Short Description:** Create and write `"Hello Node.js"` to `data.txt`, append `"\nWelcome"`, read and display the content in the console, and delete `data.txt` using synchronous `fs` methods.
- **Technologies Used:** Node.js (built-in `fs` module).

## B. Prerequisites

- **Node.js** (v18 or higher recommended)
- **VS Code** or any terminal

> Note: External npm packages are not required because this program only uses the built-in `fs` module.

## C. Dependencies and Installation Commands

No third-party dependencies are needed. Verify Node.js is installed:

```bash
node -v
```

## D. Step-by-Step Execution

1. Open your terminal and navigate to the `Q9` folder:

```bash
cd Q9
```

2. Run `sync.js` (or `npm start`):

```bash
node sync.js
```

## E. Expected Output

```text
Hello Node.js
Welcome
File Deleted
```

Because `data.txt` is deleted at the end of the script, no leftover `data.txt` file remains in `Q9/`.

## F. Common Errors and Solutions

1. **`node` is not recognized as an internal or external command**
   - **Cause:** Node.js is not installed or not added to `PATH`.
   - **Solution:** Install Node.js LTS from https://nodejs.org and restart the terminal.

2. **`Error: Cannot find module '.../sync.js'`**
   - **Cause:** Running the command outside the `Q9` folder.
   - **Solution:** Run `cd Q9` before `node sync.js`.
