# Q4 – Task Management Using useState (Installation & Execution Guide)

## A. Question Overview

- **Question Number:** Q4
- **Question Title:** Task Management Using `useState()`
- **Short Description:** Design a functional component that uses `useState()` to manage, add, display, and delete tasks in a list.
- **Technologies Used:** React.js (`react`, `react-dom`), Vite (`vite`, `@vitejs/plugin-react`).

## B. Prerequisites

- **Node.js** (v18 or higher) and **npm**
- **Web Browser**

## C. Dependencies and Installation Commands

```bash
cd Q4
npm install
```

## D. Step-by-Step Execution

```bash
cd Q4
npm install
npm run dev
```

Open the local URL printed in the terminal (e.g., `http://localhost:5173`).

## E. Expected Output

- **Browser:** Displays **"Task Manager (useState)"** with two initial sample tasks, an input box, an **Add Task** button, and a **Delete** button beside each task.
- Typing a task and clicking **Add Task** adds it to the list immediately.
- Clicking **Delete** removes that task from the list.

## F. Common Errors and Solutions

1. **Blank tasks being added**
   - **Cause:** Submitting whitespace without trimming.
   - **Solution:** Our `handleAddTask` checks `if (!taskInput.trim()) return;` to prevent empty tasks.

2. **`'vite' is not recognized`**
   - **Cause:** Dependencies not installed.
   - **Solution:** Run `npm install` inside `Q4/`.
