import React, { useState } from 'react';
import initiativesData from '../data/initiatives.json';
import caseStudiesData from '../data/case_studies.json';
import { ChevronDown, ChevronUp, ExternalLink, Award, FileText } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Initiatives = () => {
  const [activeId, setActiveId] = useState(null);

  const toggleAccordion = (index) => {
    setActiveId(activeId === index ? null : index);
  };

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <header className="page-header">
        <h1>Government Initiatives & Case Studies</h1>
        <p>Key government schemes and detailed analysis of river conservation efforts.</p>
      </header>

      <section className="initiatives-section">
        <h2 className="section-heading">Government Initiatives</h2>
        <div className="initiatives-list">
          {initiativesData.map((item, index) => (
            <div key={index} className={`initiative-card ${activeId === index ? 'active' : ''}`}>
              <button
                className="accordion-header"
                onClick={() => toggleAccordion(index)}
              >
                <div className="header-left">
                  <Award className="icon" size={24} />
                  <span className="title">{item.name}</span>
                  <span className="year-badge">{item.year}</span>
                </div>
                {activeId === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>

              <AnimatePresence>
                {activeId === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <div className="accordion-body">
                      <p className="description">{item.description}</p>

                      <div className="meta-grid">
                        <div className="meta-item">
                          <strong>Budget:</strong> {item.budget}
                        </div>
                      </div>

                      <div className="objectives-section">
                        <h4>Key Objectives:</h4>
                        <ul>
                          {item.objectives.map((obj, i) => (
                            <li key={i}>{obj}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>

      <section className="case-studies-section">
        <h2 className="section-heading">Major River Case Studies</h2>
        <div className="case-studies-grid">
          {caseStudiesData.map((study, index) => (
            <div key={index} className="case-study-card">
              <div className="cs-header">
                <FileText className="cs-icon" size={24} />
                <h3>{study.title}</h3>
              </div>
              <p className="cs-summary">{study.summary}</p>

              <div className="cs-details">
                <div className="cs-block">
                  <strong>Challenges:</strong>
                  <ul>
                    {study.challenges.map((c, i) => <li key={i}>{c}</li>)}
                  </ul>
                </div>
                <div className="cs-block">
                  <strong>Impact:</strong>
                  <p>{study.impact}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <style>{`
        .page-header {
          text-align: center;
          margin-bottom: 3rem;
        }
        .page-header h1 {
          color: var(--color-primary-dark);
        }
        
        .section-heading {
           margin-bottom: 1.5rem;
           border-bottom: 2px solid var(--color-primary);
           display: inline-block;
           padding-bottom: 0.5rem;
        }

        .initiatives-section {
          margin-bottom: 4rem;
        }

        .initiatives-list {
          display: flex;
          flex-direction: column;
          gap: 1rem;
          max-width: 900px;
          margin: 0 auto;
        }

        .initiative-card {
          background-color: var(--color-surface);
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          overflow: hidden;
          border: 1px solid transparent;
          transition: border-color 0.2s;
        }
        .initiative-card.active {
          border-color: var(--color-primary);
        }

        .accordion-header {
          width: 100%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 1.25rem;
          text-align: left;
          background: none;
        }
        
        .header-left {
          display: flex;
          align-items: center;
          gap: 1rem;
          flex: 1;
        }

        .icon {
          color: var(--color-secondary);
        }

        .title {
          font-weight: 600;
          font-size: 1.1rem;
          color: var(--color-text-main);
        }

        .year-badge {
          background-color: var(--color-water);
          color: var(--color-primary-dark);
          font-size: 0.75rem;
          padding: 0.1rem 0.5rem;
          border-radius: var(--radius-full);
          white-space: nowrap;
        }

        .accordion-body {
          padding: 0 1.25rem 1.25rem 1.25rem;
          border-top: 1px solid var(--color-background);
        }

        .description {
          margin-top: 1rem;
          color: var(--color-text-muted);
          line-height: 1.6;
        }

        .meta-grid {
          margin-top: 1rem;
          padding: 0.5rem;
          background-color: var(--color-background);
          border-radius: var(--radius-md);
          font-size: 0.875rem;
          display: inline-block;
        }

        .objectives-section {
          margin-top: 1rem;
        }
        .objectives-section h4 {
          font-size: 0.9rem;
          margin-bottom: 0.5rem;
        }
        .objectives-section ul {
          list-style-type: disc;
          padding-left: 1.5rem;
          color: var(--color-text-muted);
          font-size: 0.9rem;
        }
        .objectives-section li {
          margin-bottom: 0.25rem;
        }

        /* Case Studies */
        .case-studies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        
        .case-study-card {
          background-color: #fff;
          padding: 1.5rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-md);
          border-top: 4px solid var(--color-primary);
        }
        
        .cs-header {
           display: flex;
           align-items: center;
           gap: 0.75rem;
           margin-bottom: 1rem;
        }
        .cs-icon { color: var(--color-primary); }
        .cs-header h3 { font-size: 1.25rem; margin: 0; }
        
        .cs-summary {
           font-size: 0.95rem;
           color: var(--color-text-muted);
           margin-bottom: 1.5rem;
           line-height: 1.6;
        }
        
        .cs-details {
           background-color: var(--color-background);
           padding: 1rem;
           border-radius: var(--radius-md);
        }
        
        .cs-block { margin-bottom: 1rem; }
        .cs-block:last-child { margin-bottom: 0; }
        .cs-block strong { font-size: 0.9rem; display: block; margin-bottom: 0.5rem; color: var(--color-text-main); }
        .cs-block ul { padding-left: 1.2rem; font-size: 0.9rem; color: var(--color-text-muted); }
        .cs-block p { font-size: 0.9rem; color: var(--color-text-muted); margin: 0; }
      `}</style>
    </div>
  );
};

export default Initiatives;
