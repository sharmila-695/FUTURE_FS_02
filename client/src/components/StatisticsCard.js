import React from 'react';
import './StatisticsCard.css';

const StatisticsCard = ({ statistics, loading }) => {
  if (loading) {
    return <div className="loading">Loading statistics...</div>;
  }

  if (!statistics) {
    return null;
  }

  return (
    <div className="statistics-container">
      <div className="stat-card">
        <div className="stat-icon total">📊</div>
        <div className="stat-content">
          <div className="stat-label">Total Leads</div>
          <div className="stat-value">{statistics.totalLeads}</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon new">🆕</div>
        <div className="stat-content">
          <div className="stat-label">New Leads</div>
          <div className="stat-value">{statistics.newLeads}</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon contacted">☎️</div>
        <div className="stat-content">
          <div className="stat-label">Contacted</div>
          <div className="stat-value">{statistics.contactedLeads}</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon converted">✅</div>
        <div className="stat-content">
          <div className="stat-label">Converted</div>
          <div className="stat-value">{statistics.convertedLeads}</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon lost">❌</div>
        <div className="stat-content">
          <div className="stat-label">Lost</div>
          <div className="stat-value">{statistics.lostLeads}</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-icon rate">📈</div>
        <div className="stat-content">
          <div className="stat-label">Conversion Rate</div>
          <div className="stat-value">{statistics.conversionRate}%</div>
        </div>
      </div>
    </div>
  );
};

export default StatisticsCard;
