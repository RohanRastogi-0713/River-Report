import React from 'react';
import Navbar from '../components/Navbar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">
        <Outlet />
      </main>
      <footer className="footer">
        <div className="container">
          <p>&copy; {new Date().getFullYear()} River Report of India. Academic Project.</p>
          <p style={{ marginTop: '0.5rem', fontWeight: '500' }}>Designed and Developed by Rohan Rastogi</p>
          <p style={{ fontSize: '0.75rem', marginTop: '0.25rem', color: 'var(--color-primary)' }}>Powered by eduSCOL</p>
        </div>
      </footer>
      <style>{`
        .layout {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .main-content {
          flex: 1;
        }
        .footer {
          background-color: var(--color-surface);
          padding: 1rem 0;
          text-align: center;
          color: var(--color-text-muted);
          font-size: 0.875rem;
          border-top: 1px solid var(--color-water);
          margin-top: 2rem;
        }
      `}</style>
    </div>
  );
};

export default Layout;
