import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { leadAPI } from '../services/api';
import LeadsList from '../components/LeadsList';
import LeadForm from '../components/LeadForm';
import StatisticsCard from '../components/StatisticsCard';
import './Dashboard.css';

const Dashboard = () => {
  const [leads, setLeads] = useState([]);
  const [statistics, setStatistics] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [sourceFilter, setSourceFilter] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const itemsPerPage = 20;

  const fetchLeads = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const response = await leadAPI.getLeads({
        search: searchTerm,
        status: statusFilter,
        source: sourceFilter,
        page: currentPage,
        limit: itemsPerPage
      });
      setLeads(response.data.leads || []);
    } catch (error) {
      console.error('Error fetching leads:', error);
      setError(error.message || 'Failed to fetch leads');
    } finally {
      setLoading(false);
    }
  }, [searchTerm, statusFilter, sourceFilter, currentPage]);

  const fetchStatistics = useCallback(async () => {
    try {
      const response = await leadAPI.getStatistics();
      setStatistics(response.data);
    } catch (error) {
      console.error('Error fetching statistics:', error);
    }
  }, []);

  useEffect(() => {
    fetchLeads();
  }, [fetchLeads]);

  useEffect(() => {
    fetchStatistics();
    const statsInterval = setInterval(fetchStatistics, 30000); // Refresh stats every 30 seconds
    return () => clearInterval(statsInterval);
  }, [fetchStatistics]);

  const handleCreateLead = useCallback(async (formData) => {
    try {
      await leadAPI.createLead(formData);
      setShowForm(false);
      setMessage('Lead created successfully!');
      setTimeout(() => setMessage(''), 3000);
      setCurrentPage(1);
      fetchLeads();
      fetchStatistics();
    } catch (error) {
      setError(error.message || 'Failed to create lead');
      setTimeout(() => setError(''), 5000);
    }
  }, [fetchLeads, fetchStatistics]);

  const handleDeleteLead = useCallback(async (id) => {
    try {
      await leadAPI.deleteLead(id);
      setMessage('Lead deleted successfully!');
      setTimeout(() => setMessage(''), 3000);
      fetchLeads();
      fetchStatistics();
    } catch (error) {
      setError(error.message || 'Failed to delete lead');
      setTimeout(() => setError(''), 5000);
    }
  }, [fetchLeads, fetchStatistics]);

  const handleLogout = useCallback(() => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  }, [navigate]);

  const handleSearchChange = useCallback((value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  }, []);

  const handleStatusFilterChange = useCallback((value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  }, []);

  const handleSourceFilterChange = useCallback((value) => {
    setSourceFilter(value);
    setCurrentPage(1);
  }, []);

  const alertClass = useMemo(() => {
    return error ? 'alert-error' : message ? 'alert-success' : '';
  }, [error, message]);

  const alertMessage = useMemo(() => {
    return error || message;
  }, [error, message]);

  return (
    <div className="dashboard">
      <nav className="navbar">
        <h1>📊 Mini CRM</h1>
        <div className="navbar-links">
          <span className="user-info">Welcome, {user?.name}!</span>
          <button onClick={handleLogout} className="btn-logout">
            Logout
          </button>
        </div>
      </nav>

      <div className="main-content">
        {alertMessage && (
          <div className={`alert ${alertClass}`}>
            {alertMessage}
          </div>
        )}

        <StatisticsCard statistics={statistics} loading={loading} />

        <div className="filters-section">
          <div className="search-bar">
            <input
              type="text"
              placeholder="Search by name, email, or company..."
              value={searchTerm}
              onChange={(e) => handleSearchChange(e.target.value)}
            />
          </div>

          <div className="filter-controls">
            <select value={statusFilter} onChange={(e) => handleStatusFilterChange(e.target.value)}>
              <option value="">All Statuses</option>
              <option value="new">New</option>
              <option value="contacted">Contacted</option>
              <option value="qualified">Qualified</option>
              <option value="proposal_sent">Proposal Sent</option>
              <option value="converted">Converted</option>
              <option value="lost">Lost</option>
            </select>

            <select value={sourceFilter} onChange={(e) => handleSourceFilterChange(e.target.value)}>
              <option value="">All Sources</option>
              <option value="website">Website</option>
              <option value="email">Email</option>
              <option value="phone">Phone</option>
              <option value="referral">Referral</option>
              <option value="social_media">Social Media</option>
              <option value="other">Other</option>
            </select>

            <button 
              className="btn-create"
              onClick={() => setShowForm(!showForm)}
            >
              {showForm ? '✕ Cancel' : '+ New Lead'}
            </button>
          </div>
        </div>

        {showForm && (
          <div className="form-container">
            <LeadForm 
              onSubmit={handleCreateLead}
              onCancel={() => setShowForm(false)}
            />
          </div>
        )}

        <div className="leads-section">
          <h2>Leads</h2>
          <LeadsList 
            leads={leads}
            loading={loading}
            onDelete={handleDeleteLead}
            currentPage={currentPage}
            onPageChange={setCurrentPage}
          />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
