import React, { useState } from "react";
import "./CreateTicketForm.css";
import bgImage from "../assets/create-ticket-bg.png"; // fixed path

function CreateTicketForm({ onSubmit, onClose }) {
  const [ticketData, setTicketData] = useState({
    userName: "",
    title: "",
    description: "",
    priority: "Medium",
  });

  const [showPopup, setShowPopup] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setTicketData({ ...ticketData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(ticketData);
    if (onSubmit) onSubmit(ticketData);
    setShowPopup(true);
  };

  const handlePopupClose = () => {
    setShowPopup(false);
    if (onClose) onClose();
  };

  const handleCancel = () => {
    if (onClose) onClose();
  };

  return (
    <>
      {/* ✅ WRAP THE FORM INSIDE THIS DIV */}
      <div
        className="create-ticket-background"
        style={{ backgroundImage: `url(${bgImage})` }}
      >
        <form className="create-ticket-form" onSubmit={handleSubmit}>
          <h2>Create Ticket</h2>

          <label>
            User Name
            <input
              type="text"
              name="userName"
              value={ticketData.userName}
              onChange={handleChange}
              placeholder="Enter your name"
              required
            />
          </label>

          <label>
            Title
            <input
              type="text"
              name="title"
              value={ticketData.title}
              onChange={handleChange}
              placeholder="Enter problem title"
              required
            />
          </label>

          <label>
            Description
            <textarea
              name="description"
              value={ticketData.description}
              onChange={handleChange}
              placeholder="Describe your problem"
              rows={5}
              required
            ></textarea>
          </label>

          <label>
            Priority
            <select
              name="priority"
              value={ticketData.priority}
              onChange={handleChange}
              required
            >
              <option value="Urgent">Urgent</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>
          </label>

          <div className="form-buttons">
            <button type="submit" className="submit-btn">
              Submit Ticket
            </button>
            <button type="button" className="cancel-btn" onClick={handleCancel}>
              Cancel
            </button>
          </div>
        </form>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="popup-overlay">
          <div className="popup">
            <h3>Success!</h3>
            <p>Your ticket has been submitted successfully.</p>
            <button onClick={handlePopupClose}>OK</button>
          </div>
        </div>
      )}
    </>
  );
}

export default CreateTicketForm;
