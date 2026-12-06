# Q11 – Readable and Writable Streams (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q11
- **Question Title:** Readable and Writable Streams in Node.js
- **Short Description:** Read data from a large file (`input.txt`) using `fs.createReadStream()` and write the streamed data into `output.txt` using `fs.createWriteStream()` with stream error handling.
- **Technologies Used:** Node.js (built-in `fs` and `path` modules).

## B. Prerequisites

- **Node.js** (v18 or higher recommended)
- **VS Code** or any code editor / terminal

> Note: External npm packages are not required because this program uses built-in Node.js modules.

## C. Dependencies and Installation Commands

No third-party dependencies are required. A sample `input.txt` (~100 KB) is already included inside `Q11/`.

Verify Node.js is installed:

```bash
node -v
```

## D. Step-by-Step Execution

1. Open your terminal and navigate to `Q11`:

```bash
cd Q11
```

2. Run the stream copy script:

```bash
node streamCopy.js
```

## E. Expected Output

Console output showing chunks being read and completion:

```text
Reading chunk #1 (16384 characters)...
Reading chunk #2 (16384 characters)...
Reading chunk #3 (16384 characters)...
Reading chunk #4 (16384 characters)...
Reading chunk #5 (16384 characters)...
Reading chunk #6 (16384 characters)...
Reading chunk #7 (3789 characters)...
Stream completed! Total chunks processed: 7
Data successfully copied from 'input.txt' to 'output.txt'.
```

**Generated File:**
- `Q11/output.txt` is created with the exact contents of `Q11/input.txt`.

## F. Common Errors and Solutions

1. **`Error reading input.txt: ENOENT: no such file or directory`**
   - **Cause:** `input.txt` is missing or the script was run from the wrong folder.
   - **Solution:** Ensure `input.txt` exists inside `Q11/` and run `cd Q11` first.

2. **`output.txt` is empty or incomplete**
   - **Cause:** The process exited prematurely or an error occurred during writing.
   - **Solution:** Check disk write permissions and verify no stream error messages appeared in the console.
