import React, { useState } from 'react';
import RiverCard from '../components/RiverCard';
import riversData from '../data/rivers.json';
import { Search, Filter } from 'lucide-react';

const Rivers = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const [filterCategory, setFilterCategory] = useState('All');

    const categories = ['All', 'Himalayan', 'Peninsular', 'Coastal', 'Inland'];

    const filteredRivers = riversData.filter(river => {
        const matchesSearch = river.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
            river.states.some(s => s.toLowerCase().includes(searchTerm.toLowerCase()));

        const matchesCategory = filterCategory === 'All' || river.category === filterCategory;

        return matchesSearch && matchesCategory;
    });

    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <header className="rivers-header">
                <h1>Explore Rivers</h1>
                <p>Discover the lifelines of Indian geography.</p>
            </header>

            {/* Controls */}
            <div className="controls-section">
                <button
                    className="search-bar"
                    onClick={() => document.getElementById('search-input').focus()}
                >
                    <Search size={20} className="search-icon" />
                    <input
                        id="search-input"
                        type="text"
                        placeholder="Search by name or state..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </button>

                <div className="category-filters">
                    {categories.map(cat => (
                        <button
                            key={cat}
                            className={`filter-btn ${filterCategory === cat ? 'active' : ''}`}
                            onClick={() => setFilterCategory(cat)}
                        >
                            {cat}
                        </button>
                    ))}
                </div>
            </div>

            {/* Grid */}
            <div className="rivers-grid">
                {filteredRivers.length > 0 ? (
                    filteredRivers.map(river => (
                        <RiverCard key={river.id} river={river} />
                    ))
                ) : (
                    <div className="no-results">
                        <p>No rivers found matching your criteria.</p>
                    </div>
                )}
            </div>

            <style>{`
        .rivers-header {
          margin-bottom: 2rem;
          text-align: center;
        }
        .rivers-header h1 {
          font-size: 2rem;
          margin-bottom: 0.5rem;
          color: var(--color-primary-dark);
        }

        .controls-section {
          background-color: white;
          padding: 1rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          margin-bottom: 2rem;
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        @media (min-width: 768px) {
          .controls-section {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
          }
        }

        .search-bar {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background-color: var(--color-background);
          padding: 0.75rem 1rem;
          border-radius: var(--radius-full);
          border: 1px solid transparent;
          width: 100%;
          max-width: 400px;
          transition: border-color 0.2s;
        }
        .search-bar:focus-within {
          border-color: var(--color-primary);
        }
        .search-icon {
          color: var(--color-text-muted);
        }
        .search-bar input {
          border: none;
          background: none;
          outline: none;
          flex: 1;
          color: var(--color-text-main);
        }

        .category-filters {
          display: flex;
          gap: 0.5rem;
          overflow-x: auto;
          padding-bottom: 0.5rem; /* Scrollbar space */
        }
        
        .filter-btn {
          padding: 0.5rem 1rem;
          border-radius: var(--radius-full);
          font-size: 0.875rem;
          white-space: nowrap;
          background-color: var(--color-background);
          color: var(--color-text-muted);
          transition: all 0.2s;
        }
        .filter-btn:hover {
          background-color: var(--color-water);
          color: var(--color-primary);
        }
        .filter-btn.active {
          background-color: var(--color-primary);
          color: white;
        }

        .rivers-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
          gap: 1.5rem;
        }

        .no-results {
          grid-column: 1 / -1;
          text-align: center;
          padding: 3rem;
          color: var(--color-text-muted);
        }
      `}</style>
        </div>
    );
};

export default Rivers;
