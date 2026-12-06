# Q2 – Reusable Functional Components (Detailed Explanation)

## A. Objective

Build three reusable functional UI components—`Header`, `Navbar`, and `Footer`—and compose them together inside `App.jsx` using props.

## B. Concepts Used

- **Reusable Functional Components:** Independent UI building blocks written as functions that accept `props` to customize text, links, and callbacks.
- **Props (Properties):** Read-only inputs passed from parent (`App`) to child components (`Header`, `Navbar`, `Footer`).
- **`useState()`:** Tracks which navigation section is currently active.

## C. Folder and File Structure

- `src/components/Header.jsx`: Reusable header displaying `title` and `subtitle`.
- `src/components/Navbar.jsx`: Reusable navbar rendering a list of clickable buttons from `links` prop.
- `src/components/Footer.jsx`: Reusable footer displaying `text` prop.
- `src/App.jsx`: Parent component assembling `Header`, `Navbar`, main content, and `Footer`.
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
function Navbar({ links, activeSection, onSelectSection }) {
  return (
    <nav className="site-navbar">
      {links.map((link) => (
        <button
          key={link}
          type="button"
          className={activeSection === link ? "active" : ""}
          onClick={() => onSelectSection(link)}
        >
          {link}
        </button>
      ))}
    </nav>
  );
}
```

- **How it works:** Dynamically iterates over `links` using `.map()`, highlights the `activeSection`, and calls `onSelectSection(link)` when clicked.

## E. Execution Flow

`App renders Header, Navbar, Footer` → `User clicks Navbar button` → `onSelectSection updates activeSection state` → `App re-renders main section and active button highlight`.

## F. Important Functions and Syntax

- Destructured props: `function Header({ title, subtitle })`
- `Array.prototype.map()`: Renders dynamic lists of JSX elements with a unique `key`.

## G. Expected Output

Clicking any navbar button updates the active button style and switches the displayed content between Home, Courses, About, and Contact.

## H. Practical Examination Viva Questions

1. **What is a reusable component in React?**
   - A self-contained UI piece designed to accept props so it can be reused across multiple parts of an app with different data.
2. **What is the difference between `props` and `state`?**
   - `props` are passed from parent to child and are read-only; `state` is managed internally by a component and can change over time.
3. **Why must React component names start with a capital letter?**
   - React treats lowercase tags (like `<header>`) as built-in HTML tags and capitalized names (like `<Header />`) as custom components.
4. **Why do we pass a `key` prop when using `.map()`?**
   - It helps React efficiently identify which list items changed, were added, or were removed.
5. **Can a functional component return multiple sibling elements without a wrapper?**
   - Only if wrapped in a React Fragment (`<>...</>`).

## I. Important Points to Remember

- Component names must be PascalCase (`Header`, `Navbar`, `Footer`).
- Props flow top-down (parent → child).
- Keep UI components small and focused on one responsibility.
