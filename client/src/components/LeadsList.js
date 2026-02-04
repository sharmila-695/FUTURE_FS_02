import React from 'react';
import { Link } from 'react-router-dom';
import './LeadsList.css';

const LeadsList = ({ leads, loading, onDelete }) => {
  if (loading) {
    return <div className="loading">Loading leads...</div>;
  }

  if (!leads || leads.length === 0) {
    return <div className="no-leads">No leads found. Create one to get started!</div>;
  }

  const getStatusBadgeClass = (status) => {
    return `badge badge-${status}`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString();
  };

  return (
    <div className="leads-list">
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Company</th>
            <th>Source</th>
            <th>Status</th>
            <th>Budget</th>
            <th>Created</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {leads.map(lead => (
            <tr key={lead._id}>
              <td className="lead-name">
                <Link to={`/leads/${lead._id}`}>{lead.name}</Link>
              </td>
              <td>{lead.email}</td>
              <td>{lead.company || '-'}</td>
              <td>
                <span className="badge-pill">{lead.source}</span>
              </td>
              <td>
                <span className={getStatusBadgeClass(lead.status)}>
                  {lead.status}
                </span>
              </td>
              <td>{lead.budget ? `$${lead.budget.toLocaleString()}` : '-'}</td>
              <td>{formatDate(lead.createdAt)}</td>
              <td className="actions">
                <Link to={`/leads/${lead._id}`} className="btn-link">View</Link>
                <button 
                  className="btn-delete"
                  onClick={() => {
                    if (window.confirm('Are you sure you want to delete this lead?')) {
                      onDelete(lead._id);
                    }
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeadsList;
