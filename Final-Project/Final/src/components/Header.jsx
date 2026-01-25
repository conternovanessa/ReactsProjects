import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header style={headerStyle}>
      <h1 style={titleStyle}>
        Which Greek God is your parent, among the big three?
      </h1>

      <nav>
        <Link to="/" style={linkStyle}>Home</Link>
        {" | "}
        <Link to="/quiz" style={linkStyle}>Quiz</Link>
      </nav>
    </header>
  );
}

const headerStyle = {
  textAlign: "center",
  padding: "20px",
  backgroundColor: "#f9f9f9",
  marginBottom: "20px",
  boxShadow: "0 2px 4px rgba(0,0,0,0.1)"
};

const titleStyle = {
  fontSize: "1.8rem",
  marginBottom: "10px"
};

const linkStyle = {
  textDecoration: "none",
  color: "#2c3e50",
  fontWeight: "bold",
  margin: "0 5px"
};
