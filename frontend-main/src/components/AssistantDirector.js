import React, { useState } from 'react';
import './Dashboard.css';

const AssistantDirector = ({ user, activeTab, sidebarItems, onLogout }) => {
  const [requests, setRequests] = useState([]);

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>Assistant Director Dashboard</h1>
        <p className="user-welcome">
          Welcome, {user?.name || 'Assistant Director'} | {user?.department || 'Executive Office'}
        </p>
      </div>

      <div className="dashboard-content">
        <div className="insa-card">
          <h2>Assistant Director Content</h2>
          <p>Active Tab: {activeTab}</p>
          <p>This is the Assistant Director dashboard for INSA approval system.</p>
          <p>You have access to:</p>
          <ul>
            <li>Review and recommend requests</li>
            <li>Departmental oversight</li>
            <li>Pending review items</li>
            <li>Forward requests to Deputy Director</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default AssistantDirector;