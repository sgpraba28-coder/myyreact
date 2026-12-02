import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";

import Home from "./Home";
import StudentList from "./StudentList";
import Addstudent from "../Addstudent";

function App() {

  const [students, setStudents] = useState([
    { id: 1, name: "Arun", age: 21, department: "ECE" },
    { id: 2, name: "Priya", age: 22, department: "CSE" },
    { id: 3, name: "Kumar", age: 20, department: "IT" }
  ]);

  useEffect(() => {
    document.title = "Student Management System";
  }, [students]);

  function addStudent(student) {
    setStudents([...students, student]);
  }

  return (
    <div>

      <nav>
        <h2>Student Management</h2>

        <Link to="/">Home</Link>
        <Link to="/students">Students</Link>
        <Link to="/add">Add Student</Link>
      </nav>

      <Routes>

        <Route path="/" element={<Home />} />

        <Route
          path="/students"
          element={<StudentList students={students} />}
        />

        <Route
          path="/add"
          element={<Addstudent addStudent={addStudent} />}
        />

      </Routes>

    </div>
  );
}

export default App;