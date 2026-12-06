# Q2 – Reusable Functional Components (Detailed Explanation)

## A. Objective

Build three reusable functional UI components—`Header`, `Navbar`, and `Footer`—and compose them together inside `App.jsx` so clicking the two navbar buttons (**Home** and **About**) switches the displayed content.

## B. Concepts Used

- **Reusable Functional Components:** Independent UI building blocks written as plain JavaScript functions returning JSX (`Header`, `Navbar`, `Footer`).
- **Props (Properties):** Read-only inputs passed from parent (`App`) to child components (`Header`, `Navbar`, `Footer`).
- **`useState()`:** Keeps track of which view (`"home"` or `"about"`) is currently shown.

## C. Folder and File Structure

- `src/components/Header.jsx`: Reusable header displaying `title` and `subtitle` props.
- `src/components/Navbar.jsx`: Reusable navigation bar with two buttons (`Home` and `About`) calling `setPage`.
- `src/components/Footer.jsx`: Reusable footer displaying `text` prop.
- `src/App.jsx`: Parent component managing `page` state and assembling `Header`, `Navbar`, main content, and `Footer`.
- `src/main.jsx` & `src/index.css`: Entry point and simple layout styles.

## D. Complete Code Explanation

### 1. `Header.jsx` and `Footer.jsx`

```jsx
function Header({ title, subtitle }) {
  return (
    <header className="site-header">
      <h1>{title}</h1>
      <p>{subtitle}</p>
    </header>
  );
}
```

- **Why reusable:** Any page can pass different `title`, `subtitle`, or footer `text` props without rewriting the HTML/CSS structure.

### 2. `Navbar.jsx`

```jsx
function Navbar({ setPage }) {
  return (
    <nav className="site-navbar">
      <button type="button" onClick={() => setPage("home")}>
        Home
      </button>
      <button type="button" onClick={() => setPage("about")}>
        About
      </button>
    </nav>
  );
}
```

- **How it works:** Receives `setPage` as a prop from `App.jsx`. Clicking **Home** calls `setPage("home")`, and clicking **About** calls `setPage("about")`, updating the main content immediately.

## E. Execution Flow

`App renders Header, Navbar, and Home content` → `User clicks About button in Navbar` → `setPage("about") updates page state` → `App re-renders showing About Page`.

## F. Important Functions and Syntax

- `const [page, setPage] = useState("home")`: Stores the current page name.
- Ternary rendering: `page === "home" ? (...) : (...)` displays either Home or About content.
- Props destructuring: `function Navbar({ setPage })`.

## G. Expected Output

The page displays a Header at the top, a Navbar with **Home** and **About** buttons that switch the main content on click, and a Footer at the bottom.

## H. Practical Examination Viva Questions

1. **What is a reusable component in React?**
   - A self-contained UI piece (like a Header, Navbar, or Footer) that can be imported and reused across multiple pages without duplicating code.
2. **What is the difference between `props` and `state`?**
   - `props` are passed from parent to child and are read-only; `state` is managed internally by a component and can change over time.
3. **Why must React component names start with a capital letter?**
   - React treats lowercase tags (like `<header>` or `<nav>`) as built-in HTML tags and capitalized names (like `<Header />` or `<Navbar />`) as custom React components.
4. **How does `Navbar` communicate button clicks back to `App`?**
   - By calling the `setPage` callback function passed down from `App` as a prop.
5. **Can a functional component return multiple sibling elements without a wrapper?**
   - Only if wrapped inside a parent element (such as `<div>` or `<nav>`) or a React Fragment (`<>...</>`).

## I. Important Points to Remember

- Component names must be PascalCase (`Header`, `Navbar`, `Footer`).
- Props flow top-down (parent → child).
- Keep UI components small and focused on one responsibility.
