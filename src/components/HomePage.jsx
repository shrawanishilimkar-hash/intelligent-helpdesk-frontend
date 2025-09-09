import React from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navbar"; // <-- import Navbar here

function HomePage() {
  const navigate = useNavigate();

  const handleCreateTicketClick = () => {
    navigate("/create-ticket");
  };

  return (
    <div>
      {/* Add Navbar at the top */}
      <Navbar />

      <div
        className="homepage"
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: "#1a1a2e", // optional: dark background
          color: "white", // text white
          textAlign: "center",
          padding: "20px",
        }}
      >
        <h1>Welcome To <i>ZIRA</i></h1>
        <p>Manage your tickets efficiently</p>

        <button
          onClick={handleCreateTicketClick}
          className="create-ticket-btn"
          style={{
            marginTop: "20px",
            padding: "10px 20px",
            backgroundColor: "#4ecca3",
            color: "#000",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px",
          }}
        >
          Create Ticket
        </button>
      </div>
    </div>
  );
}

export default HomePage;
