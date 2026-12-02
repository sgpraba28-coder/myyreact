import React from "react";

function StudentCard(props) {

  return (
    <div className="card">

      <h2>{props.name}</h2>

      <p>Age: {props.age}</p>

      <p>Department: {props.department}</p>

    </div>
  );
}

export default StudentCard;