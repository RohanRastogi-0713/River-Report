import React from 'react';
import { Droplets, Map, AlertTriangle } from 'lucide-react';
import { Link } from 'react-router-dom';
import rivers from '../data/rivers.json';
import IndiaMap from '../components/IndiaMap';

const Home = () => {
    const riverCount = rivers.length;
    const majorBasins = [...new Set(rivers.map(r => r.basin))].length;
    const criticalPollution = rivers.filter(r => r.pollution_level === 'High' || r.pollution_level === 'Critical').length;

    return (
        <div className="home-page">
            <header className="hero-section">
                <div className="container hero-content">
                    <h1 className="hero-title">River Report of India</h1>
                    <p className="hero-subtitle">Exploring the lifelines of our nation: Geography, Ecology, and Conservation.</p>
                    <div className="hero-buttons">
                        <Link to="/rivers" className="btn btn-primary">Explore Rivers</Link>
                        <Link to="/pollution" className="btn btn-outline">Pollution Stats</Link>
                    </div>
                </div>
            </header>

            <section className="stats-section container">
                <div className="stat-card">
                    <Droplets className="stat-icon text-primary" />
                    <div className="stat-info">
                        <h3>{riverCount}</h3>
                        <p>Major Rivers</p>
                    </div>
                </div>
                <div className="stat-card">
                    <Map className="stat-icon text-secondary" />
                    <div className="stat-info">
                        <h3>{majorBasins}</h3>
                        <p>River Basins</p>
                    </div>
                </div>
                <div className="stat-card">
                    <AlertTriangle className="stat-icon text-accent" />
                    <div className="stat-info">
                        <h3>{criticalPollution}</h3>
                        <p>Critically Polluted</p>
                    </div>
                </div>
            </section>

            {/* Map Section */}
            <section className="map-section container">
                <h2 className="section-title">Major Rivers Map</h2>
                <IndiaMap />
            </section>

            <style>{`
        .hero-section {
          background: linear-gradient(135deg, var(--color-primary-dark), var(--color-secondary));
          color: white;
          padding: 4rem 1rem;
          text-align: center;
          margin-bottom: 2rem;
        }
        .hero-title {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          color: white;
        }
        .hero-subtitle {
          font-size: 1.25rem;
          margin-bottom: 2rem;
          opacity: 0.9;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }
        .hero-buttons {
          display: flex;
          justify-content: center;
          gap: 1rem;
        }
        .btn {
          padding: 0.75rem 1.5rem;
          border-radius: var(--radius-full);
          font-weight: 600;
          transition: transform 0.2s;
        }
        .btn:hover {
          transform: translateY(-2px);
        }
        .btn-primary {
          background-color: white;
          color: var(--color-primary-dark);
        }
        .btn-outline {
          border: 2px solid white;
          color: white;
        }
        
        .stats-section {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }
        .stat-card {
          background: var(--color-surface);
          padding: 1.5rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
          display: flex;
          align-items: center;
          gap: 1rem;
        }
        .stat-icon {
          width: 40px;
          height: 40px;
        }
        .stat-info h3 {
          font-size: 1.5rem;
          margin-bottom: 0.25rem;
        }
        .stat-info p {
          color: var(--color-text-muted);
          font-size: 0.875rem;
        }
        
        .map-section {
          margin-bottom: 3rem;
        }
        .section-title {
          margin-bottom: 1rem;
          text-align: center;
        }
      `}</style>
        </div>
    );
};

export default Home;
