import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Addstudent({ addStudent }) {

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [department, setDepartment] = useState("");

  const navigate = useNavigate();

  function handleSubmit(e) {

    e.preventDefault();

    if (!name.trim() || !age || !department.trim()) {
      alert("Please fill all fields");
      return;
    }

    const newStudent = {
      id: Date.now(),
      name: name,
      age: Number(age),
      department: department
    };

    addStudent(newStudent);

    alert("Student Added Successfully!");

    navigate("/students");
  }

  return (
    <div className="form">

      <h1>Add Student</h1>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          placeholder="Student Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />

        <input
          type="text"
          placeholder="Department"
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        />

        <button type="submit">Submit</button>

      </form>

    </div>
  );
}

export default Addstudent;