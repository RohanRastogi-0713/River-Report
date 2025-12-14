import React from 'react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
    LineChart, Line, PieChart, Pie, Cell
} from 'recharts';
import pollutionData from '../data/pollution_stats.json';
import { AlertCircle, TrendingUp, Droplet } from 'lucide-react';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042'];

const Pollution = () => {
    return (
        <div className="container" style={{ padding: '2rem 1rem' }}>
            <header className="page-header">
                <h1>Pollution & Environment Dashboard</h1>
                <p>Analyzing the environmental impact and water quality trends of Indian rivers.</p>
            </header>

            {/* Info Cards */}
            <div className="stats-overview">
                <div className="stat-box warning">
                    <AlertCircle className="stat-icon" />
                    <div>
                        <h3>75%</h3>
                        <p>Pollution from Domestic Sewage</p>
                    </div>
                </div>
                <div className="stat-box info">
                    <TrendingUp className="stat-icon" />
                    <div>
                        <h3>351</h3>
                        <p>Polluted River Stretches</p>
                    </div>
                </div>
                <div className="stat-box success">
                    <Droplet className="stat-icon" />
                    <div>
                        <h3>3.5 mg/l</h3>
                        <p>Target BOD Level</p>
                    </div>
                </div>
            </div>

            <div className="charts-grid">
                {/* BOD Trends */}
                <div className="chart-card">
                    <h2>BOD Levels Trend (mg/l)</h2>
                    <p className="chart-desc">Biological Oxygen Demand trends over the last 5 years.</p>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <LineChart data={pollutionData.pollutionTrends}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="year" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Line type="monotone" dataKey="yamuna" stroke="#ff7300" strokeWidth={2} />
                                <Line type="monotone" dataKey="ganga" stroke="#8884d8" strokeWidth={2} />
                                <Line type="monotone" dataKey="godavari" stroke="#82ca9d" strokeWidth={2} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Pollution Sources */}
                <div className="chart-card">
                    <h2>Sources of Pollution</h2>
                    <p className="chart-desc">Major contributors to river pollution in India.</p>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <PieChart>
                                <Pie
                                    data={pollutionData.sources}
                                    cx="50%"
                                    cy="50%"
                                    labelLine={false}
                                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                                    outerRadius={100}
                                    fill="#8884d8"
                                    dataKey="value"
                                >
                                    {pollutionData.sources.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* River Length Comparison */}
                <div className="chart-card full-width">
                    <h2>River Length Comparison (km)</h2>
                    <p className="chart-desc">Comparing the total lengths of major Indian rivers.</p>
                    <div className="chart-container">
                        <ResponsiveContainer width="100%" height={300}>
                            <BarChart data={pollutionData.riverLengthComparison}>
                                <CartesianGrid strokeDasharray="3 3" />
                                <XAxis dataKey="name" />
                                <YAxis />
                                <Tooltip />
                                <Legend />
                                <Bar dataKey="length" fill="#0ea5e9" name="Length (km)" />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>
            </div>

            <style>{`
        .page-header {
          text-align: center;
          margin-bottom: 2.5rem;
        }
        .page-header h1 {
          color: var(--color-primary-dark);
          margin-bottom: 0.5rem;
        }

        .stats-overview {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }

        .stat-box {
          background-color: var(--color-surface);
          padding: 1.5rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
          display: flex;
          align-items: center;
          gap: 1rem;
          border-left: 4px solid transparent;
        }
        .stat-box.warning { border-color: #f59e0b; }
        .stat-box.info { border-color: #3b82f6; }
        .stat-box.success { border-color: #10b981; }

        .stat-icon {
          width: 32px;
          height: 32px;
          opacity: 0.8;
        }
        .stat-box.warning .stat-icon { color: #f59e0b; }
        .stat-box.info .stat-icon { color: #3b82f6; }
        .stat-box.success .stat-icon { color: #10b981; }

        .stat-box h3 {
          font-size: 1.5rem;
          margin-bottom: 0.25rem;
          color: var(--color-text-main);
        }
        .stat-box p {
          color: var(--color-text-muted);
          font-size: 0.875rem;
        }

        .charts-grid {
          display: grid;
          grid-template-columns: 1fr;
          gap: 2rem;
        }
        @media (min-width: 900px) {
          .charts-grid {
            grid-template-columns: 1fr 1fr;
          }
          .full-width {
            grid-column: 1 / -1;
          }
        }

        .chart-card {
          background-color: var(--color-surface);
          padding: 1.5rem;
          border-radius: var(--radius-lg);
          box-shadow: var(--shadow-sm);
        }

        .chart-card h2 {
          font-size: 1.25rem;
          margin-bottom: 0.5rem;
        }

        .chart-desc {
          color: var(--color-text-muted);
          font-size: 0.875rem;
          margin-bottom: 1.5rem;
        }

        .chart-container {
          background-color: #fff;
          border-radius: var(--radius-md);
        }
      `}</style>
        </div>
    );
};

export default Pollution;
