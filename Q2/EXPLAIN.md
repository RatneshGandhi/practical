# Q2 – Reusable Functional Components (Detailed Explanation)

## A. Objective

Build three reusable functional UI components—`Header`, `Navbar`, and `Footer`—and compose them together inside `App.jsx`.

## B. Concepts Used

- **Reusable Functional Components:** Independent UI building blocks written as plain JavaScript functions returning JSX (`Header`, `Navbar`, `Footer`).
- **Props (Properties):** Read-only inputs passed from parent (`App`) to child components (`Header` and `Footer`) to customize their text.
- **Component Composition:** Combining multiple small components inside `App.jsx` to build a complete page layout.

## C. Folder and File Structure

- `src/components/Header.jsx`: Reusable header displaying `title` and `subtitle` props.
- `src/components/Navbar.jsx`: Reusable navigation bar displaying links (`Home`, `Courses`, `About`, `Contact`).
- `src/components/Footer.jsx`: Reusable footer displaying `text` prop.
- `src/App.jsx`: Parent component assembling `Header`, `Navbar`, main sections, and `Footer`.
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
function Navbar() {
  return (
    <nav className="site-navbar">
      <a href="#home">Home</a>
      <a href="#courses">Courses</a>
      <a href="#about">About</a>
      <a href="#contact">Contact</a>
    </nav>
  );
}
```

- **How it works:** Renders a clean `<nav>` bar with four anchor links (`#home`, `#courses`, `#about`, `#contact`) that jump to the matching `<section id="...">` elements in `App.jsx`. Because `Navbar` is its own component, it can be dropped into any page layout effortlessly.

## E. Execution Flow

`App renders Header (with props)` → `App renders Navbar` → `App renders main content sections` → `App renders Footer (with props)` → `Clicking a Navbar link scrolls to that section`.

## F. Important Functions and Syntax

- Functional component: `function Navbar() { return (...); }`
- Destructured props: `function Header({ title, subtitle })`
- Default export: `export default Navbar;`

## G. Expected Output

The page displays a Header at the top, a horizontal Navbar with four links, four content sections (`Home`, `Courses`, `About`, `Contact`), and a Footer at the bottom.

## H. Practical Examination Viva Questions

1. **What is a reusable component in React?**
   - A self-contained UI piece (like a Header, Navbar, or Footer) that can be imported and reused across multiple pages without duplicating code.
2. **What is the difference between `props` and `state`?**
   - `props` are passed from parent to child and are read-only; `state` is managed internally by a component and can change over time.
3. **Why must React component names start with a capital letter?**
   - React treats lowercase tags (like `<header>` or `<nav>`) as built-in HTML tags and capitalized names (like `<Header />` or `<Navbar />`) as custom React components.
4. **Why do we separate `Header`, `Navbar`, and `Footer` into their own files?**
   - Keeping each component in its own file makes the code easier to read, test, maintain, and reuse across different pages.
5. **Can a functional component return multiple sibling elements without a wrapper?**
   - Only if wrapped inside a parent element (such as `<div>` or `<nav>`) or a React Fragment (`<>...</>`).

## I. Important Points to Remember

- Component names must be PascalCase (`Header`, `Navbar`, `Footer`).
- Props flow top-down (parent → child).
- Keep UI components small and focused on one responsibility.
