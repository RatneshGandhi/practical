# Q12 – Buffer Operations (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q12
- **Question Title:** Buffer Operations in Node.js
- **Short Description:** Create `bufferExample.js` to create a Buffer from `"Hello"`, display it in raw/string/JSON formats, allocate and fill a 10-byte Buffer with `"A"`, modify index `0` to `66` (`'B'`), and concatenate `"Hello "` and `"World"`.
- **Technologies Used:** Node.js (global `Buffer` class).

## B. Prerequisites

- **Node.js** (v18 or higher recommended)
- **VS Code** or any terminal

> Note: `Buffer` is globally available in Node.js, so no external npm packages are needed.

## C. Dependencies and Installation Commands

No third-party packages are required. Verify Node.js is installed:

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
<Buffer 48 65 6c 6c 6f>
Hello
{ type: 'Buffer', data: [ 72, 101, 108, 108, 111 ] }
AAAAAAAAAA
BAAAAAAAAA
Hello World
```

## F. Common Errors and Solutions

1. **`Error: Cannot find module '.../bufferExample.js'`**
   - **Cause:** Running the command from outside `Q12/`.
   - **Solution:** Run `cd Q12` before running `node bufferExample.js`.

2. **Unexpected character when modifying buffer index**
   - **Cause:** Assigning a string (`b1[0] = "B"`) instead of a numeric ASCII byte value (`66`).
   - **Solution:** Use byte numbers (`0`–`255`), e.g., `b1[0] = 66` (`'B'`).
