# Q4 – Task Management Using useState (Detailed Explanation)

## A. Objective

Create a functional component in React that uses the `useState()` hook to manage a dynamic list of tasks—allowing users to add new tasks, view all tasks, and delete tasks.

## B. Concepts Used

- **`useState()` Hook:** Lets functional components store and update local state across re-renders.
- **Immutable State Updates:** Adding tasks with `[...prevTasks, newTask]` and removing tasks with `.filter()`.
- **Controlled Input:** Binding `<input>` to `taskInput` state.

## C. Folder and File Structure

- `src/App.jsx`: Functional component managing `tasks` and `taskInput` state.
- `src/main.jsx` & `src/index.css`: Application entry point and basic layout CSS.

## D. Complete Code Explanation

### 1. Initializing State (`src/App.jsx`)

```jsx
const [tasks, setTasks] = useState([
  { id: 1, text: "Revise React useState Hook" },
  { id: 2, text: "Practice Node.js File System" },
]);
const [taskInput, setTaskInput] = useState("");
```

- **What it does:** `tasks` holds an array of task objects; `taskInput` holds the current text typed by the user.

### 2. Adding and Deleting Tasks

```jsx
const handleAddTask = (event) => {
  event.preventDefault();
  const trimmedTask = taskInput.trim();
  if (!trimmedTask) return;

  setTasks((prevTasks) => [...prevTasks, { id: Date.now(), text: trimmedTask }]);
  setTaskInput("");
};

const handleDeleteTask = (taskId) => {
  setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
};
```

- **How it works:** `handleAddTask` appends a new task object and clears the input; `handleDeleteTask` uses `.filter()` to return a new array excluding the task with matching `taskId`.

## E. Execution Flow

`User types task` → `taskInput updates` → `Submit triggers handleAddTask` → `setTasks adds item` → `Component re-renders task list` → `Delete button triggers handleDeleteTask` → `setTasks filters out item`.

## F. Important Functions and Syntax

- `const [state, setState] = useState(initialValue)`: Declares state in a functional component.
- `array.filter(callback)`: Returns a new array containing only elements that pass the condition.
- `array.map(callback)`: Renders each task item as JSX.

## G. Expected Output

Users can add new tasks and delete any existing task dynamically without reloading the page.

## H. Practical Examination Viva Questions

1. **What does `useState()` return?**
   - An array with two elements: the current state value and a setter function to update it.
2. **Why do we pass a callback `(prevTasks) => ...` to `setTasks`?**
   - To ensure we always compute the new state from the latest state value, avoiding stale state bugs.
3. **Why use `.filter()` instead of `.splice()` to delete a task?**
   - `.splice()` mutates the original array directly, whereas `.filter()` returns a new array as React requires.
4. **What happens when `setTasks` is called?**
   - React schedules a re-render of the component with the updated `tasks` array.
5. **Can you call `useState()` inside an `if` block or loop?**
   - No. React Hooks must always be called at the top level of a functional component.

## I. Important Points to Remember

- Hooks (`useState`) must be called at the top level of functional components.
- State updates are asynchronous and trigger re-renders.
- Use `.filter()` for immutable deletion and spread `[...prev, newItem]` for immutable addition.
