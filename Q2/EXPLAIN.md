# Q2 – Reusable Functional Components (Detailed Explanation)

## A. Objective

Build three reusable functional UI components—`Header`, `Navbar`, and `Footer`—and compose them inside `App.jsx` using `react-router-dom` so clicking **Home** or **About** navigates between pages smoothly.

## B. Concepts Used

- **Reusable Functional Components:** Independent UI building blocks written as plain JavaScript functions returning JSX (`Header`, `Navbar`, `Footer`).
- **Props (Properties):** Read-only inputs passed from parent (`App`) to child components (`Header` and `Footer`).
- **React Router (`BrowserRouter`, `Routes`, `Route`, `Link`):** Handles client-side navigation between `/` (`Home`) and `/about` (`About`) without refreshing the browser.

## C. Folder and File Structure

- `src/components/Header.jsx`: Reusable header displaying `title` and `subtitle` props.
- `src/components/Navbar.jsx`: Reusable navigation bar with two `<Link>` components (`Home` and `About`).
- `src/components/Footer.jsx`: Reusable footer displaying `text` prop.
- `src/App.jsx`: Wraps the layout in `<BrowserRouter>` and defines `<Routes>` for `/` and `/about`.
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
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="site-navbar">
      <Link to="/">Home</Link>
      <Link to="/about">About</Link>
    </nav>
  );
}
```

- **How it works:** Uses `<Link to="...">` from `react-router-dom` so clicking **Home** or **About** updates the browser URL and renders the matching route without a full page reload.

### 3. Routing Setup (`App.jsx`)

```jsx
<BrowserRouter>
  <div className="layout">
    <Header title="University Student Portal" subtitle="Q2: Reusable Functional Components Demo" />
    <Navbar />
    <main className="site-content">
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </main>
    <Footer text="© 2026 Department of Computer Science. All rights reserved." />
  </div>
</BrowserRouter>
```

## E. Execution Flow

`BrowserRouter wraps App` → `Header, Navbar, Home (/), and Footer render` → `User clicks About <Link>` → `URL changes to /about` → `Routes renders <About />` (Header, Navbar, and Footer stay visible).

## F. Important Functions and Syntax

- `<BrowserRouter>`: Enables client-side routing via HTML5 history.
- `<Link to="/path">`: Navigates to a route without reloading the page.
- `<Routes>` & `<Route path="..." element={...} />`: Maps URL paths to components.

## G. Expected Output

Clicking **Home** opens `/` and displays the Home Page; clicking **About** opens `/about` and displays the About Page, while the reusable Header, Navbar, and Footer remain on screen.

## H. Practical Examination Viva Questions

1. **What is a reusable component in React?**
   - A self-contained UI piece (like a Header, Navbar, or Footer) that can be imported and reused across multiple pages without duplicating code.
2. **Why use `<Link>` from `react-router-dom` instead of `<a href="...">`?**
   - `<a href="...">` triggers a full browser page reload, whereas `<Link>` updates the URL and view instantly on the client side.
3. **Why must `<Navbar />` be placed inside `<BrowserRouter>`?**
   - `<Link>` relies on React Router context provided by `<BrowserRouter>`.
4. **What is the difference between `props` and `state`?**
   - `props` are passed from parent to child and are read-only; `state` is managed internally by a component and can change over time.
5. **Why must React component names start with a capital letter?**
   - React treats lowercase tags (like `<header>` or `<nav>`) as built-in HTML tags and capitalized names (like `<Header />` or `<Navbar />`) as custom React components.

## I. Important Points to Remember

- Always wrap `<Navbar />` and `<Routes>` inside `<BrowserRouter>`.
- Use `<Link to="...">` for internal React Router links.
- Component names must be PascalCase (`Header`, `Navbar`, `Footer`).
