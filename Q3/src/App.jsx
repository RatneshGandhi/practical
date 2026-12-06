import { useState } from "react";
import StudentList from "./components/StudentList.jsx";

function App() {
  const [name, setName] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [department, setDepartment] = useState("");
  const [students, setStudents] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!name.trim() || !rollNumber.trim() || !department.trim()) {
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name.trim(),
      rollNumber: rollNumber.trim(),
      department: department.trim(),
    };

    // Add new student record to state and reset form fields
    setStudents((prevStudents) => [...prevStudents, newStudent]);
    setName("");
    setRollNumber("");
    setDepartment("");
  };

  return (
    <div className="container">
      <h1>Student Registration Form</h1>

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="studentName">Student Name:</label>
          <input
            id="studentName"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter student name"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="rollNumber">Roll Number:</label>
          <input
            id="rollNumber"
            type="text"
            value={rollNumber}
            onChange={(e) => setRollNumber(e.target.value)}
            placeholder="Enter roll number"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="department">Department:</label>
          <input
            id="department"
            type="text"
            value={department}
            onChange={(e) => setDepartment(e.target.value)}
            placeholder="Enter department"
            required
          />
        </div>

        <button type="submit">Add Student</button>
      </form>

      <hr />

      <StudentList students={students} />
    </div>
  );
}

export default App;
