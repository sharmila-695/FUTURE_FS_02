import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { leadAPI } from '../services/api';
import LeadForm from '../components/LeadForm';
import './LeadDetail.css';

const LeadDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [lead, setLead] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState(false);
  const [noteContent, setNoteContent] = useState('');
  const [message, setMessage] = useState('');

  const fetchLead = useCallback(async () => {
    try {
      const response = await leadAPI.getLead(id);
      setLead(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching lead:', error);
      setMessage('Failed to load lead');
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    fetchLead();
  }, [fetchLead]);

  const handleUpdate = async (formData) => {
    try {
      await leadAPI.updateLead(id, formData);
      setMessage('Lead updated successfully!');
      setIsEditing(false);
      fetchLead();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update lead');
    }
  };

  const handleAddNote = async (e) => {
    e.preventDefault();
    if (!noteContent.trim()) {
      setMessage('Please enter a note');
      return;
    }

    try {
      await leadAPI.addNote(id, noteContent);
      setNoteContent('');
      setMessage('Note added successfully!');
      fetchLead();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to add note');
    }
  };

  const handleStatusChange = async (newStatus) => {
    try {
      await leadAPI.updateLead(id, { status: newStatus });
      setMessage('Status updated successfully!');
      fetchLead();
      setTimeout(() => setMessage(''), 3000);
    } catch (error) {
      setMessage('Failed to update status');
    }
  };

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this lead?')) {
      try {
        await leadAPI.deleteLead(id);
        navigate('/');
      } catch (error) {
        setMessage('Failed to delete lead');
      }
    }
  };

  if (loading) {
    return <div className="loading">Loading lead...</div>;
  }

  if (!lead) {
    return <div className="error">Lead not found</div>;
  }

  const getStatusBadgeClass = (status) => {
    return `badge badge-${status}`;
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString() + ' ' + new Date(date).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="lead-detail">
      <div className="navbar">
        <button onClick={() => navigate('/')} className="btn-back">← Back to Leads</button>
      </div>

      <div className="main-content">
        {message && (
          <div className="alert alert-success">
            {message}
          </div>
        )}

        <div className="lead-detail-container">
          <div className="lead-header">
            <div>
              <h1>{lead.name}</h1>
              <span className={getStatusBadgeClass(lead.status)}>
                {lead.status}
              </span>
            </div>
            <div className="lead-actions">
              <button onClick={() => setIsEditing(!isEditing)} className="btn-edit">
                {isEditing ? 'Cancel' : 'Edit'}
              </button>
              <button onClick={handleDelete} className="btn-delete">Delete</button>
            </div>
          </div>

          {isEditing ? (
            <div className="edit-form">
              <LeadForm 
                lead={lead}
                onSubmit={handleUpdate}
                onCancel={() => setIsEditing(false)}
              />
            </div>
          ) : (
            <>
              <div className="lead-info-grid">
                <div className="info-card">
                  <h3>Contact Information</h3>
                  <div className="info-group">
                    <label>Email</label>
                    <p>{lead.email}</p>
                  </div>
                  <div className="info-group">
                    <label>Phone</label>
                    <p>{lead.phone || 'Not provided'}</p>
                  </div>
                  <div className="info-group">
                    <label>Company</label>
                    <p>{lead.company || 'Not provided'}</p>
                  </div>
                </div>

                <div className="info-card">
                  <h3>Lead Details</h3>
                  <div className="info-group">
                    <label>Source</label>
                    <p className="badge-pill">{lead.source}</p>
                  </div>
                  <div className="info-group">
                    <label>Budget</label>
                    <p>{lead.budget ? `$${lead.budget.toLocaleString()}` : 'Not provided'}</p>
                  </div>
                  <div className="info-group">
                    <label>Status</label>
                    <div className="status-controls">
                      <select 
                        value={lead.status}
                        onChange={(e) => handleStatusChange(e.target.value)}
                        className="status-select"
                      >
                        <option value="new">New</option>
                        <option value="contacted">Contacted</option>
                        <option value="qualified">Qualified</option>
                        <option value="proposal_sent">Proposal Sent</option>
                        <option value="converted">Converted</option>
                        <option value="lost">Lost</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div className="info-card">
                  <h3>Timeline</h3>
                  <div className="info-group">
                    <label>Created</label>
                    <p>{formatDate(lead.createdAt)}</p>
                  </div>
                  <div className="info-group">
                    <label>Last Contacted</label>
                    <p>{lead.lastContactedAt ? formatDate(lead.lastContactedAt) : 'Never'}</p>
                  </div>
                  <div className="info-group">
                    <label>Converted</label>
                    <p>{lead.convertedAt ? formatDate(lead.convertedAt) : 'Not converted'}</p>
                  </div>
                </div>
              </div>

              {lead.tags && lead.tags.length > 0 && (
                <div className="tags-section">
                  <h3>Tags</h3>
                  <div className="tags">
                    {lead.tags.map((tag, index) => (
                      <span key={index} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              )}

              <div className="notes-section">
                <h3>Follow-up Notes</h3>

                <form onSubmit={handleAddNote} className="add-note-form">
                  <textarea
                    value={noteContent}
                    onChange={(e) => setNoteContent(e.target.value)}
                    placeholder="Add a follow-up note..."
                    rows="4"
                  />
                  <button type="submit" className="btn-add-note">Add Note</button>
                </form>

                <div className="notes-list">
                  {lead.notes && lead.notes.length > 0 ? (
                    lead.notes.map((note, index) => (
                      <div key={index} className="note-item">
                        <div className="note-header">
                          <strong>{note.createdBy?.name || 'Unknown'}</strong>
                          <span className="note-date">
                            {formatDate(note.createdAt)}
                          </span>
                        </div>
                        <p className="note-content">{note.content}</p>
                      </div>
                    ))
                  ) : (
                    <p className="no-notes">No notes yet. Add one to get started!</p>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default LeadDetail;
