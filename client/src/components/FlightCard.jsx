import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, Clock, MapPin } from 'lucide-react';

const FlightCard = ({ flight }) => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Landed': return 'badge-success';
      case 'Delayed': return 'badge-error';
      case 'In Air': return 'badge-warning';
      default: return 'badge-neutral';
    }
  };

  return (
    <Link to={`/flight/${flight.flight_id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
      <div className="glass-panel animate-fade-in" style={{ padding: '1.5rem', transition: 'transform 0.2s', cursor: 'pointer' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
          <div>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>{flight.airline}</h3>
            <span style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>{flight.flight_number}</span>
          </div>
          <span className={`badge ${getStatusColor(flight.status)}`}>
            {flight.status}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem' }}>
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{flight.departure_airport_iata}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              {new Date(flight.scheduled_departure).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>

          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5rem' }}>
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              {/* Duration calc could go here */}
              Direct
            </div>
            <div style={{ width: '100%', height: '2px', background: 'var(--glass-border)', position: 'relative' }}>
              <Plane size={16} style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%) rotate(90deg)', color: 'var(--primary)' }} />
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{flight.arrival_airport_iata}</div>
            <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>
              {new Date(flight.scheduled_arrival).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default FlightCard;
