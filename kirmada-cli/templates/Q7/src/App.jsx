import { useState, useEffect } from "react";

function App() {
  const [students, setStudents] = useState([]);

  useEffect(() => {
    fetch("/students.json")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  }, []);

  return (
    <div className="container">
      <h2>Student List</h2>
      {students.map((s) => (
        <p key={s.id}>
          {s.id} - {s.name}
        </p>
      ))}
    </div>
  );
}

export default App;
