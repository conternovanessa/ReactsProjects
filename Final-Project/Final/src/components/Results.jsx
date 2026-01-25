import React, { useContext } from "react";
import { UserContext } from "./UserContext";

export default function Results({ element, artwork, onRestart }) {
  const { name: userName } = useContext(UserContext);
  
  console.log("UserName from context:", userName); // DEBUG
  console.log("Element:", element);
  console.log("Artwork:", artwork);

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      {/* User greeting */}
      <p style={{ 
        fontSize: "1.5rem", 
        background: "rgba(0,0,0,0.5)", 
        color: "white", 
        padding: "20px", 
        borderRadius: "10px",
        margin: "20px auto",
        maxWidth: "800px"
      }}>
        <strong style={{ color: "#ffd700", fontSize: "1.8rem" }}>
          {userName || "Hero"}
        </strong>
        , your godly parent is:{" "}
        <strong style={{ color: "#ffd700", fontSize: "1.8rem" }}>
          {element}
        </strong>
      </p>

      {/* Artwork del Met Museum - CENTRATO */}
      {artwork && artwork.primaryImage ? (
        <div className="artwork" style={{ 
          maxWidth: "600px",
          margin: "30px auto",
          background: "white", 
          padding: "30px", 
          borderRadius: "15px",
          boxShadow: "0 8px 16px rgba(0,0,0,0.3)"
        }}>
          <h2 style={{ 
            marginBottom: "20px", 
            color: "#2c3e50",
            fontSize: "1.8rem"
          }}>
            {artwork.title}
          </h2>
          <img 
            src={artwork.primaryImage} 
            alt={artwork.title}
            style={{ 
              width: "100%",
              maxWidth: "500px",
              borderRadius: "10px", 
              marginBottom: "20px",
              border: "3px solid #667eea",
              boxShadow: "0 4px 8px rgba(0,0,0,0.2)"
            }}
          />
          <p style={{ 
            fontSize: "1.1rem", 
            color: "#555", 
            margin: "10px 0" 
          }}>
            <strong>Artist:</strong> {artwork.artistDisplayName || "Unknown"}
          </p>
          <p style={{ 
            fontSize: "1.1rem", 
            color: "#555", 
            margin: "10px 0" 
          }}>
            <strong>Date:</strong> {artwork.objectDate || "Unknown"}
          </p>
          {artwork.department && (
            <p style={{ 
              fontSize: "0.95rem", 
              color: "#777", 
              marginTop: "15px",
              fontStyle: "italic"
            }}>
              Department: {artwork.department}
            </p>
          )}
        </div>
      ) : (
        <div style={{ 
          maxWidth: "600px",
          margin: "30px auto",
          background: "rgba(255,255,255,0.9)", 
          padding: "60px", 
          borderRadius: "15px",
          boxShadow: "0 8px 16px rgba(0,0,0,0.3)"
        }}>
          <p style={{ 
            fontSize: "1.3rem",
            color: "#666" 
          }}>
            ⏳ Loading artwork from the Met Museum...
          </p>
        </div>
      )}

      {/* Try Again button */}
      <button
        onClick={onRestart}
        style={{ 
          marginTop: "40px", 
          padding: "15px 40px", 
          cursor: "pointer",
          fontSize: "1.1rem"
        }}
      >
        🔄 Try Again
      </button>
    </div>
  );
}