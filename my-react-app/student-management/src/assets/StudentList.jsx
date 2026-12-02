import React from "react";
import { useNavigate } from "react-router-dom";
import StudentCard from "../StudentCard";

function StudentList({ students }) {

  const navigate = useNavigate();

  return (
    <div className="container">

      <h1>Student List</h1>

      {students.map((student) => (

        <StudentCard
          key={student.id}
          name={student.name}
          age={student.age}
          department={student.department}
        />

      ))}

      <button onClick={() => navigate("/add")}>
        Add Student
      </button>

    </div>
  );
}

export default StudentList;