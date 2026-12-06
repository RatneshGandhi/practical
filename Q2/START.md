# Q2 – Reusable Functional Components (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q2
- **Question Title:** Reusable Functional Components (Header, Footer, Navbar)
- **Short Description:** Create reusable functional UI components for `Header`, `Navbar`, and `Footer`, and demonstrate their usage in `App.jsx`.
- **Technologies Used:** React.js (`react`, `react-dom`), Vite (`vite`, `@vitejs/plugin-react`).

## B. Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **Web Browser**

## C. Dependencies and Installation Commands

Dependencies in `package.json`:
- `react`, `react-dom`
- Dev dependencies: `vite`, `@vitejs/plugin-react`

```bash
cd Q2
npm install
```

## D. Step-by-Step Execution

```bash
cd Q2
npm install
npm run dev
```

Open the URL printed in the terminal (e.g., `http://localhost:5173`) in your browser.

## E. Expected Output

- **Browser:** Displays a blue **Header** banner, a **Navigation Bar** (`Home`, `Courses`, `About`, `Contact`) with anchor links that jump to each page section, the main page content, and a **Footer** at the bottom.

## F. Common Errors and Solutions

1. **Component not rendering / import error**
   - **Cause:** Incorrect relative import path or missing `export default`.
   - **Solution:** Ensure `./components/Header.jsx`, `./components/Navbar.jsx`, and `./components/Footer.jsx` exist and export their functions as default.

2. **`'vite' is not recognized`**
   - **Cause:** `npm install` was skipped.
   - **Solution:** Run `npm install` inside `Q2/`.
