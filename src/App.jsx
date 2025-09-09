import React from "react";
import { BrowserRouter as Router, Routes, Route, useNavigate } from "react-router-dom";
import HomePage from "./components/HomePage";
import CreateTicketForm from "./components/CreateTicketForm";
import Helpdesk from "./components/Helpdesk"; // added Helpdesk
import Navbar from "./components/Navbar"; // added navbar
import "./App.css";

// Helper wrapper to pass useNavigate into CreateTicketForm
function CreateTicketFormWrapper() {
  const navigate = useNavigate();
  return <CreateTicketForm onClose={() => navigate("/")} />;
}

function App() {
  return (
    <Router>
      <Navbar /> {/* Navbar shown on all pages */}
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/create-ticket" element={<CreateTicketFormWrapper />} />
        <Route path="/all-tickets" element={<Helpdesk />} /> {/* Added All Tickets route */}
      </Routes>
    </Router>
  );
}

export default App;
