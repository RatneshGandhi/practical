import Employee from "./Employee.js";

function App() {
  const employees = [
    { id: "EMP-101", name: "Neha Kulkarni", department: "Engineering" },
    { id: "EMP-102", name: "Vikram Desai", department: "Human Resources" },
    { id: "EMP-103", name: "Sonia Nair", department: "Finance" },
    { id: "EMP-104", name: "Arjun Malhotra", department: "Product Design" },
  ];

  return (
    <div className="container">
      <h1>Employee Directory (Props &amp; Reusable Component)</h1>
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
    </div>
  );
}

export default App;
