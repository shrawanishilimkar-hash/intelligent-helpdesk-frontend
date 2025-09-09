import React, { useState, useEffect } from 'react';
import './Helpdesk.css';

const Helpdesk = () => {
  // Example ticket data
  const [tickets, setTickets] = useState([
    { id: 1, title: 'Sample Ticket 1', description: 'Test description', status: 'Open', requester: 'John', agent: 'Agent A' },
    { id: 2, title: 'Sample Ticket 2', description: 'Another test', status: 'Pending', requester: 'Alice', agent: 'Agent B' },
    { id: 3, title: 'Sample Ticket 3', description: 'Lorem ipsum', status: 'Solved', requester: 'Bob', agent: 'Agent C' }
  ]);

  const [filteredTickets, setFilteredTickets] = useState(tickets);
  const [activeFilter, setActiveFilter] = useState('All tickets');
  const [searchTerm, setSearchTerm] = useState('');

  // Filter tickets based on status and search
  useEffect(() => {
    let currentTickets = [...tickets];

    if (activeFilter === 'Open') {
      currentTickets = currentTickets.filter(ticket => ticket.status === 'Open');
    } else if (activeFilter === 'Pending') {
      currentTickets = currentTickets.filter(ticket => ticket.status === 'Pending');
    } else if (activeFilter === 'Solved') {
      currentTickets = currentTickets.filter(ticket => ticket.status === 'Solved');
    }

    if (searchTerm) {
      currentTickets = currentTickets.filter(ticket =>
        ticket.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.requester.toLowerCase().includes(searchTerm.toLowerCase()) ||
        ticket.agent.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredTickets(currentTickets);
  }, [tickets, activeFilter, searchTerm]);

  const handleFilterClick = (filterName) => setActiveFilter(filterName);

  const getStatusCount = (status) => tickets.filter(ticket => ticket.status === status).length;

  return (
    <div className="helpdesk-container">
      {/* Sidebar */}
      <div className="sidebar">
        <h4>All Tickets</h4>
        <div
          className={`status-item ${activeFilter === 'Open' ? 'active' : ''}`}
          onClick={() => handleFilterClick('Open')}
        >
          New <span className="count">{getStatusCount('Open')}</span>
        </div>
        <div
          className={`status-item ${activeFilter === 'Pending' ? 'active' : ''}`}
          onClick={() => handleFilterClick('Pending')}
        >
          Ongoing <span className="count">{getStatusCount('Pending')}</span>
        </div>
        <div
          className={`status-item ${activeFilter === 'Solved' ? 'active' : ''}`}
          onClick={() => handleFilterClick('Solved')}
        >
          Solved <span className="count">{getStatusCount('Solved')}</span>
        </div>
        
        <div
          className={`status-item ${activeFilter === 'All Ticket' ? 'active' : ''}`}
          onClick={() => handleFilterClick('All Ticket')}
        >
          All Ticket <span className="count">{getStatusCount('All Ticket')}</span>
        </div>
        

      </div>

      {/* Main Content */}
      <div className="main-content">
        {/* Search Bar */}
        <div className="top-bar" style={{ justifyContent: 'center' }}>
          <input
            type="text"
            placeholder="Search tickets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{ padding: '10px 15px', width: '40%', border: '1px solid #ccc', borderRadius: '5px', fontSize: '16px' }}
          />
        </div>

        {/* Ticket Count */}
        <div className="ticket-count" style={{ textAlign: 'center', marginBottom: '10px' }}>
          {filteredTickets.length} tickets
        </div>

        {/* Ticket Table */}
        <table className="ticket-table">
          <thead>
            <tr>
              <th></th>
              <th>TITLE</th>
              <th>DESCRIPTION</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {filteredTickets.map(ticket => (
              <tr key={ticket.id}>
                <td><input type="checkbox" /></td>
                <td>{ticket.title}</td>
                <td>{ticket.description}</td>
                <td>
                  <span className={`status-tag ${ticket.status.toLowerCase()}`}>
                    {ticket.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Helpdesk;
