# Q3 – Student Registration Form (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q3
- **Question Title:** Student Registration Form & Dynamic List
- **Short Description:** Build a form to enter Student Name, Roll Number, and Department, and dynamically display entered student records using a `StudentList` component.
- **Technologies Used:** React.js (`react`, `react-dom`), Vite (`vite`, `@vitejs/plugin-react`).

## B. Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **Web Browser**

## C. Dependencies and Installation Commands

```bash
cd Q3
npm install
```

## D. Step-by-Step Execution

```bash
cd Q3
npm install
npm run dev
```

Open the local URL shown in the terminal (e.g., `http://localhost:5173`).

## E. Expected Output

- **Browser:** Displays a form with **Student Name**, **Roll Number**, and **Department** inputs and an **Add Student** button.
- Initially shows `"No student records added yet."`
- Submitting the form clears the inputs and immediately appends the new student record to the **Registered Students** list below.

## F. Common Errors and Solutions

1. **Page refreshes when clicking "Add Student"**
   - **Cause:** Missing `event.preventDefault()` in `handleSubmit`.
   - **Solution:** Ensure `event.preventDefault()` is called at the start of the submit handler.

2. **`'vite' is not recognized`**
   - **Cause:** Dependencies not installed.
   - **Solution:** Run `npm install` inside `Q3/`.
