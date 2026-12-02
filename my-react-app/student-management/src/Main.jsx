import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Harshini D", course: "CSE", year: "2nd Year" },
    { id: 2, name: "Prabakaran", course: "IT", year: "3rd Year" },
    { id: 3, name: "Nithya", course: "ECE", year: "1st Year" },
  ]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const addStudent = () => {
    if (!name || !course) return alert("Name & Course kudunga macha!");
    setStudents([...students, { id: Date.now(), name, course, year: "1st Year" }]);
    setName(""); setCourse("");
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1>🎓 Student Management</h1>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input placeholder="Student Name" value={name} onChange={(e) => setName(e.target.value)} style={{ padding: "8px", flex: 1 }} />
        <input placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} style={{ padding: "8px", flex: 1 }} />
        <button onClick={addStudent} style={{ padding: "8px 15px", background: "blue", color: "white", border: "none", cursor: "pointer" }}>Add</button>
      </div>
      {students.map((s) => (
        <div key={s.id} style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "10px", borderRadius: "8px", display: "flex", justifyContent: "space-between" }}>
          <div><b>{s.name}</b><br /><small>{s.course} - {s.year}</small></div>
          <button onClick={() => setStudents(students.filter((x) => x.id !== s.id))} style={{ background: "red", color: "white", border: "none", padding: "5px 10px", cursor: "pointer" }}>Delete</button>
        </div>
      ))}
      <p>Total Students: {students.length}</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);import React, { useState } from "react";
import ReactDOM from "react-dom/client";
import "./style.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Harshini D", course: "CSE", year: "2nd Year" },
    { id: 2, name: "Prabakaran", course: "IT", year: "3rd Year" },
    { id: 3, name: "Nithya", course: "ECE", year: "1st Year" },
  ]);
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");

  const addStudent = () => {
    if (!name || !course) return alert("Name & Course kudunga macha!");
    setStudents([...students, { id: Date.now(), name, course, year: "1st Year" }]);
    setName(""); setCourse("");
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1>🎓 Student Management</h1>
      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input placeholder="Student Name" value={name} onChange={(e) => setName(e.target.value)} style={{ padding: "8px", flex: 1 }} />
        <input placeholder="Course" value={course} onChange={(e) => setCourse(e.target.value)} style={{ padding: "8px", flex: 1 }} />
        <button onClick={addStudent} style={{ padding: "8px 15px", background: "blue", color: "white", border: "none", cursor: "pointer" }}>Add</button>
      </div>
      {students.map((s) => (
        <div key={s.id} style={{ border: "1px solid #ddd", padding: "10px", marginBottom: "10px", borderRadius: "8px", display: "flex", justifyContent: "space-between" }}>
          <div><b>{s.name}</b><br /><small>{s.course} - {s.year}</small></div>
          <button onClick={() => setStudents(students.filter((x) => x.id !== s.id))} style={{ background: "red", color: "white", border: "none", padding: "5px 10px", cursor: "pointer" }}>Delete</button>
        </div>
      ))}
      <p>Total Students: {students.length}</p>
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);