import React from 'react';
import './TicketListItem.css';

function TicketListItem({ ticket, onClick, isSelected }) {
  
  const getStatusClass = (status) => {
    switch (status) {
      case 'New': return 'status-new';
      case 'Ongoing': return 'status-ongoing';
      case 'Solved': return 'status-solved';
      default: return '';
    }
  };

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'High': return 'priority-high';
      case 'Medium': return 'priority-medium';
      case 'Low': return 'priority-low';
      default: return '';
    }
  };

  return (
    <div
      className={`ticket-list-item ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
    >
      
      <div className="ticket-header-row">
        <span className="ticket-id">#{ticket.id}</span>
        <span className={`ticket-status ${getStatusClass(ticket.status)}`}>
          {ticket.status}
        </span>
        <span className={`ticket-priority ${getPriorityClass(ticket.priority)}`}>
          {ticket.priority}
        </span>
      </div>

      <h3 className="ticket-title">{ticket.title}</h3>

      <p className="ticket-description-short">
        {ticket.description.length > 100
          ? ticket.description.substring(0, 100) + '...'
          : ticket.description}
      </p>

      <div className="ticket-footer-row">
        <span>
          {ticket.department} • {ticket.category} • {ticket.assignee}
        </span>
        <span>{ticket.created}</span>
      </div>

    </div>
  );
}

export default TicketListItem;
