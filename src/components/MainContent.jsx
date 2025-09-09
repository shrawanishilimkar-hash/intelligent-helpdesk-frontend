import React from 'react';
import './MainContent.css';
import TicketList from './TicketList';
import TicketDetails from './TicketDetails';

function MainContent({ tickets, selectedTicket, setSelectedTicket }) {
  return (
    <div className="main-content">
      
      <div className="top-bar">
        {/* User icon and Create New Ticket button */}
        <div className="top-bar-right">
         
          <div className="icon-button">🔔</div>
          <div className="icon-button">👤</div>
        </div>
      </div>

      <div className="content-area">
        
        <div className="tickets-section">
          <div className="tickets-header">
            <h2>My Tickets</h2>
            <div className="search-bar">
              <input type="text" placeholder="Search tickets..." />
              <button>🔍</button>
            </div>
          </div>

          <TicketList
            tickets={tickets}
            setSelectedTicket={setSelectedTicket}
            selectedTicketId={selectedTicket?.id}
          />
        </div>

        {selectedTicket && (
          <TicketDetails
            ticket={selectedTicket}
            setSelectedTicket={setSelectedTicket}
          />
        )}

      </div>

    </div>
  );
}

export default MainContent;
