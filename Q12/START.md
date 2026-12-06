# Q12 – Buffer Operations (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q12
- **Question Title:** Buffer Operations in Node.js
- **Short Description:** Create `bufferExample.js` demonstrating creating a Buffer from a string, displaying it in raw/string/JSON formats, allocating and filling a Buffer of size 10, modifying content via indexing, and concatenating two Buffers.
- **Technologies Used:** Node.js (global `Buffer` class).

## B. Prerequisites

- **Node.js** (v18 or higher recommended)
- **VS Code** or any code editor / terminal

> Note: `Buffer` is globally available in Node.js, so no external npm packages or `require()` imports are needed.

## C. Dependencies and Installation Commands

No third-party packages are required.

Verify Node.js is installed:

```bash
node -v
```

## D. Step-by-Step Execution

1. Open your terminal and navigate to `Q12`:

```bash
cd Q12
```

2. Run `bufferExample.js`:

```bash
node bufferExample.js
```

## E. Expected Output

```text
=== Node.js Buffer Operations ===

1. Buffer created from string 'Hello Node.js'.

2. Displaying Buffer in different formats:
   Raw format   : <Buffer 48 65 6c 6c 6f 20 4e 6f 64 65 2e 6a 73>
   String format: Hello Node.js
   JSON format  : {"type":"Buffer","data":[72,101,108,108,111,32,78,111,100,101,46,106,115]}

3. Empty Buffer of size 10 filled with 'A':
   Raw format   : <Buffer 41 41 41 41 41 41 41 41 41 41>
   String format: AAAAAAAAAA

4. Modified Buffer using indexing (index 0 -> 'Z', index 1 -> 'B'):
   Raw format   : <Buffer 5a 42 41 41 41 41 41 41 41 41>
   String format: ZBAAAAAAAA

5. Concatenating two Buffers:
   Buffer 1     : Full Stack 
   Buffer 2     : Development
   Combined Raw : <Buffer 46 75 6c 6c 20 53 74 61 63 6b 20 44 65 76 65 6c 6f 70 6d 65 6e 74>
   Combined Str : Full Stack Development
```

## F. Common Errors and Solutions

1. **`Error: Cannot find module '.../bufferExample.js'`**
   - **Cause:** Running the command from the wrong folder.
   - **Solution:** Run `cd Q12` before running `node bufferExample.js`.

2. **Unexpected character when modifying buffer index**
   - **Cause:** Assigning a string like `'Z'` directly (`buf[0] = 'Z'`) instead of a numeric byte/ASCII value (`90`).
   - **Solution:** Assign byte values (`0`–`255`), e.g., `filledBuffer[0] = 90` (`'Z'`) or `'Z'.charCodeAt(0)`.
