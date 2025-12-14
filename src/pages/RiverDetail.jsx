import React from 'react';
import { useParams, Link } from 'react-router-dom';
import riversData from '../data/rivers.json';
import { MapPin, ArrowLeft, Droplets, Activity, Shield, AlertTriangle, Waves, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const RiverDetail = () => {
  const { id } = useParams();
  const river = riversData.find(r => r.id === id);

  if (!river) {
    return <div className="container" style={{ padding: '4rem' }}>River not found. <Link to="/rivers">Go back</Link></div>;
  }

  const getPollutionColor = (level) => {
    switch (level?.toLowerCase()) {
      case 'low': return { bg: '#dcfce7', text: '#166534' };
      case 'medium': return { bg: '#fef9c3', text: '#854d0e' };
      case 'high': return { bg: '#ffedd5', text: '#9a3412' };
      case 'severe': return { bg: '#fee2e2', text: '#991b1b' };
      default: return { bg: '#f3f4f6', text: '#374151' };
    }
  };

  const pColor = getPollutionColor(river.pollution_level);

  return (
    <div className="river-detail-page">
      <div className="container" style={{ padding: '2rem 1rem' }}>
        <Link to="/rivers" className="back-link">
          <ArrowLeft size={20} /> Back to Rivers
        </Link>

        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="detail-header"
        >
          <div className="header-content">
            <h1 className="river-title">{river.name} River</h1>
            <div className="river-tags">
              <span className="tag basin-tag">{river.basin}</span>
              <span className="tag category-tag">{river.category}</span>
            </div>
            <p className="river-origin">
              <MapPin size={18} /> Origin: {river.origin}
            </p>
          </div>
          <div className="header-stat">
            <span className="stat-value">{river.length}</span>
            <span className="stat-label">Total Length</span>
          </div>
        </motion.div>

        {/* Description */}
        <div className="section-card">
          <h2>Overview</h2>
          <p>{river.description}</p>
        </div>

        {/* Key Details Grid */}
        <div className="details-grid">
          <div className="section-card">
            <h3><MapPin size={20} /> States Covered</h3>
            <div className="pill-list">
              {river.states.map(state => <span key={state} className="pill">{state}</span>)}
            </div>
          </div>

          <div className="section-card">
            <h3><Droplets size={20} /> Major Tributaries</h3>
            <div className="pill-list">
              {river.tributaries.map(t => <span key={t} className="pill">{t}</span>)}
            </div>
          </div>

          <div className="section-card">
            <h3>Major Cities</h3>
            <div className="pill-list">
              {river.major_cities.map(city => <span key={city} className="pill">{city}</span>)}
            </div>
          </div>
        </div>

        {/* Extended Details for Project Requirements */}
        <div className="extended-details-grid">
          {river.water_usage && (
            <div className="section-card">
              <h3><Zap size={20} className="text-primary" /> Water Usage</h3>
              <p>{river.water_usage}</p>
            </div>
          )}

          {river.flood_drought && (
            <div className="section-card">
              <h3><Waves size={20} className="text-accent" /> Flood & Drought History</h3>
              <p>{river.flood_drought}</p>
            </div>
          )}
        </div>

        {/* Pollution & Quality */}
        <div className="pollution-section">
          <div className="section-card pollution-card">
            <div className="pollution-header">
              <h2>Pollution Status</h2>
              <span
                className="status-badge"
                style={{ backgroundColor: pColor.bg, color: pColor.text }}
              >
                {river.pollution_level}
              </span>
            </div>

            <p><strong>Status:</strong> {river.pollution_status}</p>

            <div className="water-quality-grid">
              <div className="wq-item">
                <span className="wq-label">BOD</span>
                <span className="wq-value">{river.water_quality.bod}</span>
              </div>
              <div className="wq-item">
                <span className="wq-label">pH Level</span>
                <span className="wq-value">{river.water_quality.ph}</span>
              </div>
              <div className="wq-item">
                <span className="wq-label">DO (Dissolved Oxygen)</span>
                <span className="wq-value">{river.water_quality.do}</span>
              </div>
            </div>
          </div>

          <div className="section-card conservation-card">
            <h2><Shield size={24} className="text-secondary" /> Conservation Efforts</h2>
            <p>{river.conservation}</p>
          </div>
        </div>

      </div>

      <style>{`
        .back-link {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--color-text-muted);
          margin-bottom: 2rem;
          font-weight: 500;
        }
        .back-link:hover {
          color: var(--color-primary);
        }

        .detail-header {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          margin-bottom: 2.5rem;
          padding-bottom: 2rem;
          border-bottom: 1px solid var(--color-water);
        }
        @media (min-width: 768px) {
          .detail-header {
            flex-direction: row;
            justify-content: space-between;
            align-items: flex-start;
          }
        }

        .river-title {
          font-size: 2.5rem;
          color: var(--color-primary-dark);
          margin-bottom: 0.5rem;
        }

        .river-tags {
          display: flex;
          gap: 0.5rem;
          margin-bottom: 1rem;
        }

        .tag {
          font-size: 0.875rem;
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
          font-weight: 500;
        }
        .basin-tag { background-color: var(--color-water); color: var(--color-primary-dark); }
        .category-tag { background-color: #f1f5f9; color: var(--color-text-muted); }

        .river-origin {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--color-text-muted);
        }

        .header-stat {
          background-color: var(--color-surface);
          padding: 1rem 2rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          text-align: center;
          min-width: 150px;
        }
        .stat-value {
          display: block;
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--color-primary);
        }
        .stat-label {
          font-size: 0.875rem;
          color: var(--color-text-muted);
        }

        .section-card {
          background-color: var(--color-surface);
          padding: 1.5rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          margin-bottom: 1.5rem;
        }
        
        .section-card h2, .section-card h3 {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          margin-bottom: 1rem;
          font-size: 1.25rem;
        }
        .section-card h3 { font-size: 1.1rem; color: var(--color-text-main); }

        .details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }

        .extended-details-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 1.5rem;
          margin-bottom: 1.5rem;
        }
        
        .pill-list {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        .pill {
          background-color: var(--color-background);
          border: 1px solid var(--color-water);
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
          font-size: 0.875rem;
        }

        .pollution-section {
          display: grid;
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }
        @media (min-width: 768px) {
          .pollution-section {
            grid-template-columns: 3fr 2fr;
          }
        }

        .pollution-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 1rem;
        }

        .status-badge {
          font-weight: 600;
          padding: 0.25rem 0.75rem;
          border-radius: var(--radius-full);
        }

        .water-quality-grid {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 1rem;
          margin-top: 1.5rem;
          padding-top: 1.5rem;
          border-top: 1px solid var(--color-background);
        }

        .wq-item {
          text-align: center;
        }
        .wq-label {
          display: block;
          font-size: 0.75rem;
          color: var(--color-text-muted);
          margin-bottom: 0.25rem;
        }
        .wq-value {
          font-weight: 600;
          color: var(--color-text-main);
        }
        
        .conservation-card {
          border-left: 4px solid var(--color-secondary);
        }
      `}</style>
    </div>
  );
};

export default RiverDetail;
