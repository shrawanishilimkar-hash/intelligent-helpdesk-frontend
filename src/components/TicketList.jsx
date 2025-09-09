import React from 'react';
import TicketListItem from './TicketListItem';
import './TicketList.css';

function TicketList({ tickets, setSelectedTicket, selectedTicketId }) {
  return (
    <div className="ticket-list">
      {tickets.map(ticket => (
        <TicketListItem
          key={ticket.id}
          ticket={ticket}
          onClick={() => setSelectedTicket(ticket)}
          isSelected={ticket.id === selectedTicketId}
        />
      ))}
    </div>
  );
}

export default TicketList;
