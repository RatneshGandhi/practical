# Q2 – Reusable Functional Components (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q2
- **Question Title:** Reusable Functional Components (Header, Footer, Navbar)
- **Short Description:** Create reusable functional UI components for `Header`, `Navbar` (using `react-router-dom`), and `Footer`, and demonstrate their usage in `App.jsx`.
- **Technologies Used:** React.js (`react`, `react-dom`), React Router (`react-router-dom`), Vite (`vite`, `@vitejs/plugin-react`).

## B. Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **Web Browser**

## C. Dependencies and Installation Commands

Dependencies in `package.json`:
- `react`, `react-dom`, `react-router-dom`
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

- **Browser:** Displays a blue **Header** banner, a **Navigation Bar** with two React Router links (**Home** `/` and **About** `/about`) that switch routes without reloading the page, and a **Footer** at the bottom.

## F. Common Errors and Solutions

1. **`Cannot find module 'react-router-dom'`**
   - **Cause:** Dependencies have not been installed after updating `package.json`.
   - **Solution:** Run `npm install` inside `Q2/`.

2. **`useHref() may be used only in the context of a <Router> component`**
   - **Cause:** `<Navbar />` (which uses `<Link>`) was rendered outside `<BrowserRouter>`.
   - **Solution:** Keep `<Navbar />` inside `<BrowserRouter>` in `App.jsx`.

3. **`'vite' is not recognized`**
   - **Cause:** `npm install` was skipped.
   - **Solution:** Run `npm install` inside `Q2/`.
