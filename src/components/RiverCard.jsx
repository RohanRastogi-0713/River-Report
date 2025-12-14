import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Droplets } from 'lucide-react';
import '../styles/RiverCard.css';

const RiverCard = ({ river }) => {
    // Determine pollution badge color
    const getPollutionColor = (level) => {
        switch (level?.toLowerCase()) {
            case 'low': return 'bg-green-100 text-green-800';
            case 'medium': return 'bg-yellow-100 text-yellow-800';
            case 'high': return 'bg-orange-100 text-orange-800';
            case 'severe': return 'bg-red-100 text-red-800';
            case 'critical': return 'bg-red-200 text-red-900';
            default: return 'bg-gray-100 text-gray-800';
        }
    };

    return (
        <div className="river-card">
            <div className="card-header">
                <h3 className="river-name">{river.name}</h3>
                <span className={`pollution-badge ${getPollutionColor(river.pollution_level)}`}>
                    {river.pollution_level} Pollution
                </span>
            </div>

            <div className="card-body">
                <div className="info-row">
                    <MapPin size={16} className="icon" />
                    <span className="info-text">{river.origin}</span>
                </div>
                <div className="info-row">
                    <Droplets size={16} className="icon" />
                    <span className="info-text">{river.length}</span>
                </div>
                <p className="river-desc-short">{river.description.substring(0, 80)}...</p>
            </div>

            <div className="card-footer">
                <span className="river-basin">{river.basin}</span>
                <Link to={`/rivers/${river.id}`} className="view-link">
                    Details <ArrowRight size={16} />
                </Link>
            </div>
        </div>
    );
};

export default RiverCard;
