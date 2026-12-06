# Q8 – Props and Reusable Employee Cards (Detailed Explanation)

## A. Objective

Create a parent component named `App.js` containing an array of employees and pass **Employee Name**, **Employee ID**, and **Department** via **props** to a reusable child component named `Employee.js`, dynamically displaying at least three employee cards.

## B. Concepts Used

- **Parent-to-Child Communication (Props):** Passing custom attributes (`name`, `employeeId`, `department`) from `App.js` to `Employee.js`.
- **Reusable Component:** Writing `<Employee />` once and rendering it dynamically for every employee in the array using `.map()`.
- **Vite JSX-in-`.js` Configuration:** Using `vite.config.js` so `App.js` and `Employee.js` keep the exact `.js` filenames required by the question.

## C. Folder and File Structure

- `src/App.js`: Parent component storing the `employees` array and mapping `<Employee />` cards.
- `src/Employee.js`: Reusable child component receiving `name`, `employeeId`, and `department` props.
- `src/main.js` & `src/index.css`: Entry point and card grid CSS.
- `vite.config.js`: Configured to treat `src/*.js` files as JSX.

## D. Complete Code Explanation

### 1. Child Component (`src/Employee.js`)

```jsx
function Employee({ name, employeeId, department }) {
  return (
    <div className="employee-card">
      <h2>{name}</h2>
      <p><strong>Employee ID:</strong> {employeeId}</p>
      <p><strong>Department:</strong> {department}</p>
    </div>
  );
}
```

- **What it does:** Destructures `name`, `employeeId`, and `department` from `props` and renders a card layout for one employee.

### 2. Parent Component (`src/App.js`)

```jsx
<div className="cards-grid">
  {employees.map((emp) => (
    <Employee
      key={emp.id}
      name={emp.name}
      employeeId={emp.id}
      department={emp.department}
    />
  ))}
</div>
```

- **How it works:** Loops over the 4-item `employees` array and renders a separate `<Employee />` card for each record, passing its fields as props and `emp.id` as the React `key`.

## E. Execution Flow

`App.js defines employees array` → `.map() iterates each employee` → `Renders <Employee /> with props` → `Employee.js displays card UI`.

## F. Important Functions and Syntax

- `employees.map((emp) => <Employee ... />)`: Dynamic list rendering.
- Props destructuring: `function Employee({ name, employeeId, department })`.

## G. Expected Output

Four distinct employee cards rendered using a single reusable `Employee` component.

## H. Practical Examination Viva Questions

1. **What are props in React?**
   - Short for "properties"; read-only data passed from a parent component to a child component.
2. **Can a child component modify the props it receives?**
   - No. Props are immutable (read-only) inside the child component.
3. **Why is `key={emp.id}` passed when rendering `<Employee />`, even though `Employee.js` doesn't use `props.key`?**
   - `key` is a special React attribute used internally for list reconciliation and is not passed as a normal prop.
4. **How does `App.js` display multiple cards without duplicating HTML?**
   - By calling `employees.map(...)` to reuse `<Employee />` dynamically for each array item.
5. **What is props destructuring?**
   - Extracting prop fields directly in the function parameter (`{ name, employeeId, department }`) instead of writing `props.name`, `props.employeeId`, etc.

## I. Important Points to Remember

- Filenames match the question: `App.js` and `Employee.js`.
- Always pass a unique `key` when rendering components inside `.map()`.
- Keep child card components stateless and driven by props when they only display data.
