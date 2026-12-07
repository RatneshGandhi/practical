# Q1 – React Router Navigation (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q1
- **Question Title:** React Router Navigation
- **Short Description:** Implement navigation between Home, Register, and Registered Users pages using functional components and React Router.
- **Technologies Used:** React.js (`react`, `react-dom`), React Router (`react-router-dom`), Vite (`vite`, `@vitejs/plugin-react`).

## B. Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **VS Code** (optional)
- **Web Browser** (Chrome, Edge, Firefox)

## C. Dependencies and Installation Commands

Dependencies defined in `package.json`:
- `react`
- `react-dom`
- `react-router-dom`
- Dev dependencies: `vite`, `@vitejs/plugin-react`

To install all dependencies from the `Q1` folder:

```bash
cd Q1
npm install
```

*(If creating from scratch: `npm install react react-dom react-router-dom` and `npm install -D vite @vitejs/plugin-react`.)*

## D. Step-by-Step Execution

1. Navigate to the `Q1` folder:

```bash
cd Q1
```

2. Install dependencies (if not already installed):

```bash
npm install
```

3. Start the Vite development server:

```bash
npm run dev
```

4. Open the local URL shown in the terminal (typically `http://localhost:5173`) in your web browser.

To create a production build:

```bash
npm run build
```

## E. Expected Output

- **Terminal:** Vite starts and prints `Local: http://localhost:5173/`.
- **Browser:**
  - Displays a navigation bar with **Home**, **Register**, and **Registered Users** links.
  - Clicking **Home** (`/`) displays the welcome page.
  - Clicking **Register** (`/register`) shows a registration form (Full Name, Email Address). Submitting adds the user and redirects to `/users`.
  - Clicking **Registered Users** (`/users`) lists all registered users dynamically.

## F. Common Errors and Solutions

1. **`'vite' is not recognized as an internal or external command`**
   - **Cause:** Dependencies have not been installed yet.
   - **Solution:** Run `npm install` inside `Q1/`.

2. **`Cannot find module 'react-router-dom'`**
   - **Cause:** `react-router-dom` is missing from `node_modules`.
   - **Solution:** Run `npm install react-router-dom`.

3. **Port 5173 already in use**
   - **Cause:** Another Vite server is running.
   - **Solution:** Stop the other server or use the next available port printed by Vite (e.g., `5174`).
