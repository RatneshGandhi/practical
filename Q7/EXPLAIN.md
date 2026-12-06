# Q7 – Fetch JSON Data (Detailed Explanation)

## A. Objective

Store structured sample data in a JSON file (`public/data.json`) and fetch and display it dynamically inside a React list component (`ItemList.jsx`).

## B. Concepts Used

- **JSON (JavaScript Object Notation):** Lightweight text format for storing and exchanging structured data.
- **Vite `public/` Directory:** Files inside `public/` are served at the root URL (so `public/data.json` is accessible at `/data.json`).
- **Fetch API (`fetch()`):** Built-in browser API for making asynchronous HTTP requests returning a Promise.
- **`useEffect()` + `useState()`:** Fetches data once on mount and stores the loaded array, `loading` flag, and `error` state.

## C. Folder and File Structure

- `public/data.json`: JSON array containing 4 sample course records.
- `src/components/ItemList.jsx`: List component that fetches `/data.json` and renders `<ul><li>...</li></ul>`.
- `src/App.jsx`: Renders the page heading and `<ItemList />`.
- `src/main.jsx` & `src/index.css`: Entry point and simple styles.

## D. Complete Code Explanation

### 1. JSON Data (`public/data.json`)

Stores an array of objects with `id`, `title`, `instructor`, and `credits`.

### 2. Fetching and Rendering (`src/components/ItemList.jsx`)

```jsx
useEffect(() => {
  fetch("/data.json")
    .then((response) => {
      if (!response.ok) {
        throw new Error("Failed to fetch JSON data.");
      }
      return response.json();
    })
    .then((data) => {
      setItems(data);
      setLoading(false);
    })
    .catch((err) => {
      setError(err.message);
      setLoading(false);
    });
}, []);
```

- **What it does:** Requests `/data.json`, verifies `response.ok`, parses the response body via `response.json()`, saves the parsed array into `items`, and turns off `loading`. Any network or parse failure is caught and stored in `error`.

## E. Execution Flow

`App renders ItemList` → `ItemList shows Loading...` → `useEffect calls fetch('/data.json')` → `response.json() parses JSON` → `setItems(data)` → `ItemList renders <ul> list`.

## F. Important Functions and Syntax

- `fetch("/data.json")`: Sends a GET request to load the JSON file.
- `response.json()`: Parses the HTTP response body as JSON (returns a Promise).
- `items.map((item) => <li key={item.id}>...</li>)`: Renders each JSON record.

## G. Expected Output

Displays all 4 courses from `public/data.json` in a clean list.

## H. Practical Examination Viva Questions

1. **Why is `data.json` placed in the `public/` folder in Vite?**
   - Static files in `public/` are served directly at `/filename` without bundling, making them reachable via `fetch("/data.json")`.
2. **Why do we check `if (!response.ok)` before calling `response.json()`?**
   - `fetch()` only rejects on network failures, not HTTP 404/500 errors, so checking `response.ok` catches missing files properly.
3. **What does `response.json()` return?**
   - A Promise that resolves to the parsed JavaScript object or array.
4. **Why do we use `loading` and `error` states?**
   - To give clear user feedback while waiting for the async request or if fetching fails.
5. **Can we use `async/await` instead of `.then()` inside `useEffect`?**
   - Yes, by defining an inner `async` function inside `useEffect` and calling it.

## I. Important Points to Remember

- JSON requires double quotes around keys and string values, with no trailing commas.
- Always handle loading and error states when fetching data.
- Pass `[]` to `useEffect` so `fetch()` runs only once on mount instead of every render.
