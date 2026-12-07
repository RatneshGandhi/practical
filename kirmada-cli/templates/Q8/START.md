# Q8 – Props and Reusable Employee Cards (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q8
- **Question Title:** Props and Reusable Employee Cards
- **Short Description:** Create a parent component (`src/App.js`) holding employee records and pass Employee Name, Employee ID, and Department via props to a reusable child component (`src/Employee.js`) to render at least three employee cards dynamically.
- **Technologies Used:** React.js (`react`, `react-dom`), Vite (`vite`, `@vitejs/plugin-react`).

## B. Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **Web Browser**

## C. Dependencies and Installation Commands

```bash
cd Q8
npm install
```

## D. Step-by-Step Execution

```bash
cd Q8
npm install
npm run dev
```

Open the local URL printed in the terminal (e.g., `http://localhost:5173`).

## E. Expected Output

- **Browser:** Displays **"Employee Directory (Props & Reusable Component)"** with 4 employee cards rendered in a responsive grid using the `Employee` component:
  - Neha Kulkarni (`EMP-101`, Engineering)
  - Vikram Desai (`EMP-102`, Human Resources)
  - Sonia Nair (`EMP-103`, Finance)
  - Arjun Malhotra (`EMP-104`, Product Design)

## F. Common Errors and Solutions

1. **JSX syntax error in `.js` files with Vite**
   - **Cause:** Vite expects `.jsx` by default unless configured to transform `.js` files as JSX.
   - **Solution:** `Q8/vite.config.js` already includes `transformWithEsbuild` for `.js` files so `App.js` and `Employee.js` work cleanly.

2. **Missing `key` warning in console**
   - **Cause:** Mapping `<Employee />` without a unique `key` prop.
   - **Solution:** Keep `key={emp.id}` on `<Employee />`.
