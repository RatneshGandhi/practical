# Q3 – Student Registration Form (Detailed Explanation)

## A. Objective

Create a controlled React form for entering **Student Name**, **Roll Number**, and **Department**, store submitted records in state, and render them dynamically via a separate `StudentList` component.

## B. Concepts Used

- **Controlled Form Inputs:** Input fields whose values are bound to React state (`value={name}`) and updated via `onChange`.
- **`useState()`:** Manages both form field values and the `students` array.
- **Component Composition & Props:** Passing the `students` array from `App.jsx` to `StudentList.jsx`.
- **Conditional Rendering:** Showing a fallback message when `students.length === 0`.

## C. Folder and File Structure

- `src/App.jsx`: Renders the student registration form, handles submission, and stores `students` state.
- `src/components/StudentList.jsx`: Receives `students` via props and renders the `<ul>` list.
- `src/main.jsx` & `src/index.css`: App mount and basic form styling.

## D. Complete Code Explanation

### 1. Controlled Form & Submit Handler (`src/App.jsx`)

```jsx
const handleSubmit = (event) => {
  event.preventDefault();
  if (!name.trim() || !rollNumber.trim() || !department.trim()) return;

  const newStudent = {
    id: Date.now(),
    name: name.trim(),
    rollNumber: rollNumber.trim(),
    department: department.trim(),
  };

  setStudents((prevStudents) => [...prevStudents, newStudent]);
  setName("");
  setRollNumber("");
  setDepartment("");
};
```

- **How it works:** Prevents default form reload, validates non-empty fields, creates a new student object with a unique `id`, immutably appends it to `students` using the spread operator `...prevStudents`, and clears the form inputs.

### 2. Dynamic List Component (`src/components/StudentList.jsx`)

```jsx
if (students.length === 0) {
  return <p>No student records added yet.</p>;
}
return (
  <ul className="student-list">
    {students.map((student) => (
      <li key={student.id}>
        <strong>{student.name}</strong> — Roll No: {student.rollNumber} | Department: {student.department}
      </li>
    ))}
  </ul>
);
```

- **What it does:** Renders an empty-state message when no records exist; otherwise renders one `<li>` per student.

## E. Execution Flow

`User types into inputs` → `onChange updates state` → `User clicks Add Student` → `handleSubmit creates record & updates students array` → `StudentList re-renders with new student`.

## F. Important Functions and Syntax

- `event.preventDefault()`: Stops HTML form submission from reloading the page.
- `[...prevStudents, newStudent]`: Immutably adds an item to a React state array.
- `students.map(...)`: Converts array objects into JSX list items.

## G. Expected Output

Every submitted student appears immediately in the list below the form without reloading the browser.

## H. Practical Examination Viva Questions

1. **What is a controlled component in React?**
   - An input element whose value is controlled by React state (`value` + `onChange`).
2. **Why should we not mutate state arrays directly with `students.push(...)`?**
   - React relies on new object/array references to detect changes and trigger a re-render.
3. **Why do we call `event.preventDefault()` on `onSubmit`?**
   - Native HTML forms send a request and reload the page by default; `preventDefault()` keeps it inside React.
4. **What does the spread operator `[...prev, item]` do?**
   - Creates a shallow copy of the previous array with the new item appended at the end.
5. **Why is `StudentList` separated from `App`?**
   - Separation of concerns makes the list component modular and reusable.

## I. Important Points to Remember

- Never push directly into React state arrays; always create a new array.
- Reset form state variables after adding a record.
- Always provide a unique `key` on mapped elements.
