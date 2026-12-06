# Q7 – Fetch JSON Data (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q7
- **Question Title:** Fetch JSON Data Using a List Component
- **Short Description:** Create a local JSON file (`public/data.json`) storing sample course data, fetch it using the Fetch API inside a list component (`ItemList.jsx`), and render the items dynamically.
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

- **Browser:** Briefly displays `Loading data...`, then renders a bulleted list of 4 courses fetched from `public/data.json`:
  - **Introduction to React.js** — Dr. Ananya Verma (4 Credits)
  - **Node.js & Express Backend** — Prof. Rohan Mehta (4 Credits)
  - **MongoDB NoSQL Databases** — Dr. Kavita Nair (3 Credits)
  - **RESTful API Design** — Prof. Siddharth Rao (3 Credits)

## F. Common Errors and Solutions

1. **`Error: Failed to fetch JSON data.` or `Unexpected token '<' in JSON`**
   - **Cause:** `data.json` is not placed in the `public/` folder or has invalid JSON syntax (such as trailing commas).
   - **Solution:** Keep `data.json` inside `Q7/public/data.json` so Vite serves it at `/data.json`, and validate JSON syntax.

2. **`'vite' is not recognized`**
   - **Cause:** Dependencies not installed.
   - **Solution:** Run `npm install` inside `Q7/`.
