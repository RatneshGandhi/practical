# Q6 – Live Clock Using useEffect (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q6
- **Question Title:** Live Digital Clock Using `useEffect()`
- **Short Description:** Build a live digital clock that updates every second using `useEffect()` and `setInterval()`, with proper cleanup using `clearInterval()`.
- **Technologies Used:** React.js (`react`, `react-dom`), Vite (`vite`, `@vitejs/plugin-react`).

## B. Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **Web Browser**

## C. Dependencies and Installation Commands

```bash
cd Q6
npm install
```

## D. Step-by-Step Execution

```bash
cd Q6
npm install
npm run dev
```

Open the URL printed in the terminal (e.g., `http://localhost:5173`) in your browser.

## E. Expected Output

- **Browser:** Displays the current date and a live digital clock (e.g., `2:15:30 PM`) that ticks and updates every second automatically.

## F. Common Errors and Solutions

1. **Clock ticks erratically or leaks memory**
   - **Cause:** Missing `clearInterval(timerId)` cleanup in `useEffect()` or missing `[]` dependency array (which creates a new interval on every render).
   - **Solution:** Pass `[]` as the second argument to `useEffect()` and return `() => clearInterval(timerId)`.

2. **`'vite' is not recognized`**
   - **Cause:** Dependencies not installed.
   - **Solution:** Run `npm install` inside `Q6/`.
