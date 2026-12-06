# Q11 – Readable and Writable Streams (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q11
- **Question Title:** Readable and Writable Streams in Node.js
- **Short Description:** Read data from a large file (`input.txt`) using `fs.createReadStream()` and write the streamed data into `output.txt` using `fs.createWriteStream()` and `.pipe()`.
- **Technologies Used:** Node.js (built-in `fs` module).

## B. Prerequisites

- **Node.js** (v18 or higher recommended)
- **VS Code** or any terminal

> Note: External npm packages are not required because this program only uses the built-in `fs` module.

## C. Dependencies and Installation Commands

No third-party dependencies are required. A sample `input.txt` file is already included inside `Q11/`.

Verify Node.js is installed:

```bash
node -v
```

## D. Step-by-Step Execution

1. Open your terminal and navigate to `Q11`:

```bash
cd Q11
```

2. Run `stream.js` (or `npm start`):

```bash
node stream.js
```

## E. Expected Output

Console output:

```text
File Copied Successfully
```

**Generated File:**
- `Q11/output.txt` is created with the exact contents of `Q11/input.txt`.

## F. Common Errors and Solutions

1. **`ENOENT: no such file or directory, open 'input.txt'`**
   - **Cause:** Running `node stream.js` outside `Q11/` or missing `input.txt`.
   - **Solution:** Ensure you run `cd Q11` first so `input.txt` is in the current working directory.

2. **`output.txt` is empty**
   - **Cause:** `input.txt` is empty.
   - **Solution:** Ensure `input.txt` has content before running `node stream.js`.
