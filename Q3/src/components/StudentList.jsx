function StudentList({ students }) {
  if (students.length === 0) {
    return <p>No student records added yet.</p>;
  }

  return (
    <div>
      <h2>Registered Students</h2>
      <ul className="student-list">
        {students.map((student) => (
          <li key={student.id} className="student-item">
            <strong>{student.name}</strong> — Roll No: {student.rollNumber} |
            Department: {student.department}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
