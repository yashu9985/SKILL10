import React, { useState } from "react";

function App() {

  const [student, setStudent] = useState({
    name: "Ravi",
    course: "Computer Science",
    marks: 85
  });

  const updateMarks = () => {
    setStudent({
      ...student,
      marks: student.marks + 5
    });
  };

  const updateName = () => {
    setStudent({
      ...student,
      name: "Anil"
    });
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>React useState Object Example</h2>

      <p><b>Name:</b> {student.name}</p>
      <p><b>Course:</b> {student.course}</p>
      <p><b>Marks:</b> {student.marks}</p>

      <button onClick={updateMarks}>Increase Marks</button>
      <br /><br />
      <button onClick={updateName}>Change Name</button>
    </div>
  );
}

export default App;