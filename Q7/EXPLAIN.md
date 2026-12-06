# Q7 – Fetch JSON Data (Detailed Explanation)

## A. Objective

Store sample student data in a JSON file (`public/students.json`), fetch it on component mount using `fetch()` inside `useEffect()`, and display the list using `.map()`.

## B. Concepts Used

- **JSON (JavaScript Object Notation):** Lightweight text format for storing structured data (`id` and `name`).
- **Vite `public/` Directory:** Files inside `public/` are served at the root URL (so `public/students.json` is accessible at `/students.json`).
- **Fetch API (`fetch()`):** Built-in browser function for making asynchronous HTTP requests returning a Promise.
- **`useState()` + `useEffect()`:** Stores the fetched `students` array in state and fetches `/students.json` once when the component loads (`[]`).

## C. Folder and File Structure

- `public/students.json`: JSON array containing 4 sample student records.
- `src/App.jsx`: Fetches `/students.json` inside `useEffect()` and displays each student.
- `src/main.jsx` & `src/index.css`: Entry point and simple styles.

## D. Complete Code Explanation

### 1. JSON Data (`public/students.json`)

Stores an array of student objects with `id` and `name`.

### 2. Fetching and Rendering (`src/App.jsx`)

```jsx
const [students, setStudents] = useState([]);

useEffect(() => {
  fetch("/students.json")
    .then((res) => res.json())
    .then((data) => setStudents(data));
}, []);
```

- **What it does:** Runs once on page load (`[]`), fetches `/students.json`, parses the JSON response with `res.json()`, and stores the array in `students` via `setStudents(data)`.

```jsx
{students.map((s) => (
  <p key={s.id}>
    {s.id} - {s.name}
  </p>
))}
```

- **What it does:** Loops through `students` using `.map()` and displays each student's `id` and `name` with a unique `key={s.id}`.

## E. Execution Flow

`App mounts with students = []` → `useEffect calls fetch('/students.json')` → `res.json() parses JSON` → `setStudents(data) updates state` → `App re-renders displaying Student List`.

## F. Important Functions and Syntax

- `fetch("/students.json")`: Sends a GET request to load the JSON file.
- `res.json()`: Parses the HTTP response body as JSON (returns a Promise).
- `students.map((s) => <p key={s.id}>...</p>)`: Renders each student record.

## G. Expected Output

Displays `"Student List"` followed by `1 - Aarav Sharma`, `2 - Priya Patel`, `3 - Rohan Mehta`, and `4 - Ananya Verma`.

## H. Practical Examination Viva Questions

1. **Why is `students.json` placed in the `public/` folder in Vite?**
   - Static files in `public/` are served directly at `/filename` without bundling, making them reachable via `fetch("/students.json")`.
2. **What does `res.json()` return?**
   - A Promise that resolves to the parsed JavaScript array or object.
3. **Why do we pass `[]` as the second argument to `useEffect()`?**
   - So `fetch()` runs only once when the component mounts instead of running on every re-render.
4. **Why is `key={s.id}` required inside `.map()`?**
   - React uses `key` to uniquely identify each rendered element during list updates.
5. **What is the initial value of `students` in `useState([])` and why is it an empty array?**
   - `[]` (empty array) so `students.map(...)` works safely on the first render before `fetch()` finishes.

## I. Important Points to Remember

- JSON requires double quotes around keys and string values, with no trailing commas.
- Always initialize list state as `[]` when using `.map()`.
- Pass `[]` to `useEffect` so `fetch()` runs once on mount.
