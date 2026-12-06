# Q1 – React Router Navigation (Detailed Explanation)

## A. Objective

Apply React functional components and `react-router-dom` to navigate smoothly between three pages—**Home**, **Register**, and **Registered Users**—without full-page browser reloads.

## B. Concepts Used

- **Functional Components:** Plain JavaScript functions returning JSX UI.
- **Single-Page Application (SPA) Routing:** Updating the URL and visible view client-side without fetching a new HTML page from the server.
- **React Router (`BrowserRouter`, `Routes`, `Route`, `NavLink`, `useNavigate`):** Maps URL paths (`/`, `/register`, `/users`) to React page components.
- **`useState()`:** Stores the list of registered users in `App.jsx` so newly registered users appear on the Registered Users page.

## C. Folder and File Structure

- `index.html`: Root HTML page containing `<div id="root"></div>`.
- `vite.config.js`: Vite configuration with React plugin.
- `package.json`: Lists `react`, `react-dom`, `react-router-dom`, and Vite scripts.
- `src/main.jsx`: Mounts `<App />` into the DOM.
- `src/index.css`: Basic layout and navigation styling.
- `src/App.jsx`: Configures `BrowserRouter`, navigation links, shared `users` state, and routes.
- `src/pages/Home.jsx`: Home page component.
- `src/pages/Register.jsx`: Registration form page component.
- `src/pages/RegisteredUsers.jsx`: Displays the list of registered users.

## D. Complete Code Explanation

### 1. Router Setup & Shared State (`src/App.jsx`)

```jsx
<BrowserRouter>
  <nav>
    <NavLink to="/" end>Home</NavLink>
    <NavLink to="/register">Register</NavLink>
    <NavLink to="/users">Registered Users</NavLink>
  </nav>
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/register" element={<Register onAddUser={handleAddUser} />} />
    <Route path="/users" element={<RegisteredUsers users={users} />} />
  </Routes>
</BrowserRouter>
```

- **What it does:** Wraps the app in `<BrowserRouter>`, renders persistent navigation links using `<NavLink>`, and swaps the active page inside `<Routes>` based on the current URL.
- **Why it is used:** Keeps `users` state in the parent `App` component so data created in `Register` is immediately visible in `RegisteredUsers`.

### 2. Registration Form & Programmatic Navigation (`src/pages/Register.jsx`)

```jsx
const handleSubmit = (event) => {
  event.preventDefault();
  onAddUser({ name: name.trim(), email: email.trim() });
  navigate("/users");
};
```

- **What it does:** Prevents page reload on submit, passes the new user up to `App` via `onAddUser`, and navigates to `/users` using `useNavigate()`.

### 3. Rendering Registered Users (`src/pages/RegisteredUsers.jsx`)

Uses `.map()` over the `users` prop to render each user's name and email with a unique `key={user.id}`.

## E. Execution Flow

`User clicks NavLink` → `URL updates via BrowserRouter` → `Matching Route renders page` → `Form submit calls onAddUser` → `App updates users state` → `useNavigate('/users')` → `RegisteredUsers renders updated list`.

## F. Important Functions and Syntax

- `<BrowserRouter>`: Enables HTML5 history-based routing.
- `<Routes>` / `<Route path="..." element={...} />`: Matches URLs to components.
- `<NavLink to="...">`: Link component that automatically applies an `active` class when matched.
- `useNavigate()`: Hook returning a function to redirect programmatically.

## G. Expected Output

Navigating between Home, Register, and Registered Users updates the URL and page content instantly; submitting a new user redirects to `/users` and displays the newly added user.

## H. Practical Examination Viva Questions

1. **What is React Router?**
   - A standard routing library for React that enables navigation among views in a single-page application without reloading the browser.
2. **What is the difference between `<Link>` and `<NavLink>`?**
   - `<NavLink>` is a specialized `<Link>` that automatically adds an `active` class when its route matches the current URL.
3. **What is the role of `<BrowserRouter>`?**
   - It uses the browser's HTML5 History API (`pushState`) to keep the UI synchronized with the URL.
4. **How do you navigate programmatically after submitting a form?**
   - Using the `useNavigate()` hook (e.g., `navigate("/users")`).
5. **Why did we keep `users` state in `App.jsx` instead of `Register.jsx`?**
   - So both `Register` (writer) and `RegisteredUsers` (reader) can share the same state ("lifting state up").

## I. Important Points to Remember

- Always wrap `<Routes>` inside `<BrowserRouter>`.
- Use `end` prop on the root `<NavLink to="/" end>` so `/` doesn't stay active on `/register`.
- Always call `event.preventDefault()` on form submit in React.
