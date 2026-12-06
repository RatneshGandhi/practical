function Employee({ name, employeeId, department }) {
  return (
    <div className="employee-card">
      <h2>{name}</h2>
      <p>
        <strong>Employee ID:</strong> {employeeId}
      </p>
      <p>
        <strong>Department:</strong> {department}
      </p>
    </div>
  );
}

export default Employee;
