import React from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css"; // your existing CSS

function Navbar() {
  const navigate = useNavigate();

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <h2 onClick={() => navigate("/")}><i>ZIRA</i></h2>
      </div>

      <div className="navbar-right">
        {/* Only All Tickets button remains */}
        <button onClick={() => navigate("/all-tickets")}>All Tickets</button>
      </div>
    </nav>
  );
}

export default Navbar;
