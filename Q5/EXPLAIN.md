# Q5 – Automatic Input Focus Using useRef (Detailed Explanation)

## A. Objective

Use React's `useRef()` hook to directly access an `<input>` DOM element and automatically focus it as soon as the page loads.

## B. Concepts Used

- **`useRef()` Hook:** Creates a mutable reference object (`{ current: initialValue }`) that persists across renders without triggering re-renders when changed.
- **DOM Ref Binding (`ref={inputRef}`):** Connects a React ref to an actual HTML DOM element once mounted.
- **`useEffect(..., [])`:** Runs once right after the initial DOM render so `inputRef.current` is guaranteed to point to the `<input>` element.

## C. Folder and File Structure

- `src/App.jsx`: Functional component creating `inputRef`, focusing on mount, and displaying typed text.
- `src/main.jsx` & `src/index.css`: Mount point and input focus outline styling.

## D. Complete Code Explanation

### 1. Creating the Ref & Focusing on Load (`src/App.jsx`)

```jsx
const inputRef = useRef(null);

useEffect(() => {
  if (inputRef.current) {
    inputRef.current.focus();
  }
}, []);
```

- **What it does:** Initializes `inputRef` as `null`. After React renders `<input ref={inputRef} ... />` into the DOM, `inputRef.current` holds the actual HTML `<input>` element, and `useEffect` calls `.focus()` on it once (`[]` dependency array).

### 2. Attaching the Ref

```jsx
<input
  ref={inputRef}
  type="text"
  value={text}
  onChange={(e) => setText(e.target.value)}
  placeholder="Start typing immediately..."
/>
```

## E. Execution Flow

`Component mounts` → `React assigns DOM <input> to inputRef.current` → `useEffect runs once` → `inputRef.current.focus()` → `Input box receives focus immediately`.

## F. Important Functions and Syntax

- `const ref = useRef(null)`: Initializes a ref container.
- `<input ref={ref} />`: Binds the DOM node to `ref.current`.
- `ref.current.focus()`: Native DOM method that places keyboard focus on the element.

## G. Expected Output

Loading the page immediately places the blinking text cursor inside the input box.

## H. Practical Examination Viva Questions

1. **What is `useRef()` used for in React?**
   - Accessing DOM elements directly (like focusing inputs or scrolling) and storing mutable values across renders without causing re-renders.
2. **What is the difference between `useState()` and `useRef()`?**
   - Updating `useState` triggers a component re-render; updating `ref.current` does not trigger a re-render.
3. **Why do we call `inputRef.current.focus()` inside `useEffect()`?**
   - Because DOM elements do not exist yet during the render phase; `useEffect` runs after React mounts the DOM nodes.
4. **What does the empty dependency array `[]` in `useEffect` mean?**
   - Run the effect only once after the initial mount.
5. **What is `inputRef.current` before the component mounts?**
   - `null` (or whatever initial value was passed to `useRef()`).

## I. Important Points to Remember

- `useRef()` returns `{ current: ... }`.
- Always access `.current` inside `useEffect` or event handlers, not during render.
- `[]` ensures auto-focus runs once on page load.
