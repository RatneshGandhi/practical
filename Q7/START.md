# Q7 – Fetch JSON Data (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q7
- **Question Title:** Fetch JSON Data in React
- **Short Description:** Create a local JSON file (`public/students.json`) storing sample student records, fetch it using `fetch()` inside `useEffect()`, and display the student list in `App.jsx`.
- **Technologies Used:** React.js (`react`, `react-dom`), Fetch API, JSON, Vite (`vite`, `@vitejs/plugin-react`).

## B. Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **Web Browser**

## C. Dependencies and Installation Commands

```bash
cd Q7
npm install
```

## D. Step-by-Step Execution

```bash
cd Q7
npm install
npm run dev
```

Open the local URL printed in the terminal (e.g., `http://localhost:5173`).

## E. Expected Output

- **Browser:** Displays **"Student List"** and renders all 4 records fetched from `public/students.json`:
  - `1 - Aarav Sharma`
  - `2 - Priya Patel`
  - `3 - Rohan Mehta`
  - `4 - Ananya Verma`

## F. Common Errors and Solutions

1. **`Unexpected token '<' in JSON` or empty list**
   - **Cause:** `students.json` is not placed in the `public/` folder or contains invalid JSON syntax (such as trailing commas).
   - **Solution:** Keep `students.json` inside `Q7/public/students.json` so Vite serves it at `/students.json`, and validate JSON syntax.

2. **`'vite' is not recognized`**
   - **Cause:** Dependencies not installed.
   - **Solution:** Run `npm install` inside `Q7/`.
