# Q6 – Live Clock Using useEffect (Detailed Explanation)

## A. Objective

Use `useEffect()` to start a 1-second interval timer that updates the displayed clock every second, and clean up the interval using `clearInterval()` when the component unmounts.

## B. Concepts Used

- **`useEffect()` Hook:** Handles side effects in functional components (timers, subscriptions, data fetching).
- **`setInterval()` & `clearInterval()`:** Browser timer APIs for running a callback repeatedly and stopping it cleanly.
- **Effect Cleanup Function:** Returning a function from `useEffect()` tells React to run cleanup before unmounting (or before re-running the effect), preventing memory leaks.
- **`Date` Object:** JavaScript built-in object formatted via `.toLocaleTimeString()` and `.toLocaleDateString()`.

## C. Folder and File Structure

- `src/App.jsx`: Functional component holding `currentTime` state and `useEffect()` interval logic.
- `src/main.jsx` & `src/index.css`: Mount point and centered clock display styling.

## D. Complete Code Explanation

```jsx
const [currentTime, setCurrentTime] = useState(new Date());

useEffect(() => {
  const timerId = setInterval(() => {
    setCurrentTime(new Date());
  }, 1000);

  return () => {
    clearInterval(timerId);
  };
}, []);
```

- **What it does:** Sets initial time to `new Date()`. On mount, `setInterval` updates `currentTime` every `1000` ms (1 second), causing React to re-render the updated time.
- **Why cleanup matters:** In React 18/19 `StrictMode` (development) or when navigating away from a component, React unmounts the component. Calling `clearInterval(timerId)` stops the background timer so multiple intervals do not pile up or leak memory.

## E. Execution Flow

`Mount App` → `Initial time rendered` → `useEffect starts setInterval(1000ms)` → `Every second setCurrentTime(new Date())` → `UI updates` → `On unmount clearInterval(timerId)`.

## F. Important Functions and Syntax

- `useEffect(effectFn, [])`: Runs `effectFn` once on mount.
- `setInterval(callback, 1000)`: Calls `callback` every 1000 ms and returns a timer ID.
- `clearInterval(timerId)`: Cancels the interval timer.
- `new Date().toLocaleTimeString()`: Formats the time according to the user's locale.

## G. Expected Output

The clock updates smoothly once per second without flickering or creating duplicate intervals.

## H. Practical Examination Viva Questions

1. **Why do we use `useEffect()` for `setInterval()` instead of putting it directly inside the component body?**
   - Putting `setInterval()` directly in the render body would create a brand new interval on every single render, causing an infinite cascade of timers.
2. **What is the purpose of returning `() => clearInterval(timerId)` from `useEffect()`?**
   - It is the cleanup function that stops the timer when the component unmounts, preventing memory leaks.
3. **What does the empty dependency array `[]` do?**
   - Ensures the timer is created only once when the component mounts.
4. **How many milliseconds are in 1 second?**
   - `1000` milliseconds.
5. **What happens in `<React.StrictMode>` during development?**
   - React intentionally mounts, unmounts, and remounts components once in development to verify that your `useEffect` cleanup (`clearInterval`) works properly.

## I. Important Points to Remember

- Always pair `setInterval()` in `useEffect()` with `clearInterval()` in the cleanup function.
- Always pass `[]` if the timer only needs to start once on mount.
- Avoid putting timers directly in the component render body.
