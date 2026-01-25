//Hold the logic for displaying the questions
import React from "react";

export default function Question({ question, options, onAnswer }) {
  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h2>{question}</h2>
      
      <div style={{ marginTop: "30px" }}>
        {options.map(function (option) {
          return (
            <button
              key={option}
              onClick={function () {
                onAnswer(option);
              }}
              style={{
                display: "block",
                margin: "10px auto",
                padding: "15px 30px",
                fontSize: "16px",
                cursor: "pointer",
                minWidth: "300px"
              }}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}