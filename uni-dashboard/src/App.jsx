
import React from "react";
import "./App.css";

function App() {
  const faculty = [
    { name: "Dr. Guhlam Mustafa", department: "Computer Science", email: "gmustafa@uni.edu" },
    { name: "Dr. Sara Ali", department: "Software Engineering", email: "sara@uni.edu" },
    { name: "Mr. Sujahat", department: "Information Technology", email: "sujahat@uni.edu" }
  ];

  return (
    <div className="dashboard">

      <header>
        <h1>University Dashboard</h1>
        <p>Welcome to University Management System</p>
      </header>

      <div className="stats">
        <div className="card">
          <h2>1200</h2>
          <p>Total Students</p>
        </div>

        <div className="card">
          <h2>85</h2>
          <p>Total Faculty</p>
        </div>

        <div className="card">
          <h2>6</h2>
          <p>Departments</p>
        </div>
      </div>

      <h2>Faculty Information</h2>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Department</th>
            <th>Email</th>
          </tr>
        </thead>

        <tbody>
          {faculty.map((teacher, index) => (
            <tr key={index}>
              <td>{teacher.name}</td>
              <td>{teacher.department}</td>
              <td>{teacher.email}</td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default App;
