# Q5 – Automatic Input Focus Using useRef (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q5
- **Question Title:** Automatic Input Focus Using `useRef()`
- **Short Description:** Automatically focus on an input text box when the page loads using React's `useRef()` and `useEffect()` hooks.
- **Technologies Used:** React.js (`react`, `react-dom`), Vite (`vite`, `@vitejs/plugin-react`).

## B. Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **Web Browser**

## C. Dependencies and Installation Commands

```bash
cd Q5
npm install
```

## D. Step-by-Step Execution

```bash
cd Q5
npm install
npm run dev
```

Open the local URL printed in the terminal (e.g., `http://localhost:5173`).

## E. Expected Output

- **Browser:** As soon as the page loads, the cursor is already placed inside the input box (highlighted with a blue focus ring), allowing you to type immediately without clicking the input.
- Clicking **Focus Input** re-focuses the input box programmatically.

## F. Common Errors and Solutions

1. **Input does not auto-focus**
   - **Cause:** Missing `ref={inputRef}` on the `<input>` element or calling `.focus()` outside `useEffect()`.
   - **Solution:** Ensure `ref={inputRef}` is attached and `inputRef.current.focus()` runs inside `useEffect(..., [])`.

2. **`Cannot read properties of null (reading 'focus')`**
   - **Cause:** Accessing `inputRef.current` before the component finishes mounting.
   - **Solution:** Only call `inputRef.current.focus()` inside `useEffect()` with a null check.
