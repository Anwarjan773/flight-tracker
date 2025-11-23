import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, Map, Clock, Plane } from 'lucide-react';

const FlightDetails = () => {
  const { flightId } = useParams();
  const [flight, setFlight] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFlight = async () => {
      try {
        const res = await axios.get(`http://localhost:3001/api/flights/${flightId}`);
        setFlight(res.data);
      } catch (err) {
        console.error('Failed to fetch flight details', err);
      } finally {
        setLoading(false);
      }
    };
    fetchFlight();
  }, [flightId]);

  if (loading) return <div className="container" style={{ paddingTop: '2rem' }}>Loading details...</div>;
  if (!flight) return <div className="container" style={{ paddingTop: '2rem' }}>Flight not found.</div>;

  return (
    <div className="container animate-fade-in">
      <Link to="/" className="btn" style={{ background: 'var(--surface)', color: 'var(--text)', marginBottom: '2rem' }}>
        <ArrowLeft size={18} /> Back to Search
      </Link>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '2rem' }}>
        {/* Main Info */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="glass-panel" style={{ padding: '2rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
              <div>
                <h1 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>{flight.flight_number}</h1>
                <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem' }}>{flight.airline}</p>
              </div>
              <div className="badge badge-success" style={{ fontSize: '1rem', padding: '0.5rem 1rem' }}>
                {flight.status}
              </div>
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', position: 'relative' }}>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--primary)' }}>{flight.departure_airport_iata}</div>
                <div style={{ fontSize: '1.125rem' }}>{flight.departure_airport?.city}</div>
                <div style={{ color: 'var(--text-muted)' }}>{new Date(flight.scheduled_departure).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
              </div>

              <div style={{ flex: 1, padding: '0 2rem', textAlign: 'center' }}>
                <div style={{ borderTop: '2px dashed var(--text-muted)', position: 'relative', top: '50%' }}>
                  <Plane size={24} style={{ position: 'absolute', top: '-14px', left: '50%', transform: 'translateX(-50%) rotate(90deg)', color: 'var(--text-muted)', background: 'var(--glass)' }} />
                </div>
                <div style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>{flight.aircraft_type}</div>
              </div>

              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '3rem', fontWeight: '800', color: 'var(--secondary)' }}>{flight.arrival_airport_iata}</div>
                <div style={{ fontSize: '1.125rem' }}>{flight.arrival_airport?.city}</div>
                <div style={{ color: 'var(--text-muted)' }}>{new Date(flight.scheduled_arrival).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="glass-panel" style={{ height: '400px', display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#1e293b', position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, opacity: 0.2, backgroundImage: 'radial-gradient(#475569 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            <div style={{ textAlign: 'center', zIndex: 1 }}>
              <Map size={48} style={{ color: 'var(--text-muted)', marginBottom: '1rem' }} />
              <p style={{ color: 'var(--text-muted)' }}>Live Flight Map Integration</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>(Requires External API)</p>
            </div>
          </div>
        </div>

        {/* Sidebar Details */}
        <div className="glass-panel" style={{ padding: '1.5rem', height: 'fit-content' }}>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 'bold', marginBottom: '1.5rem', borderBottom: '1px solid var(--glass-border)', paddingBottom: '1rem' }}>Flight Information</h3>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Aircraft</div>
              <div style={{ fontWeight: '600' }}>{flight.aircraft_type}</div>
            </div>
            
            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Scheduled Departure</div>
              <div style={{ fontWeight: '600' }}>{new Date(flight.scheduled_departure).toLocaleString()}</div>
            </div>

            <div>
              <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Scheduled Arrival</div>
              <div style={{ fontWeight: '600' }}>{new Date(flight.scheduled_arrival).toLocaleString()}</div>
            </div>

            {flight.actual_departure && (
              <div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '0.25rem' }}>Actual Departure</div>
                <div style={{ fontWeight: '600', color: 'var(--success)' }}>{new Date(flight.actual_departure).toLocaleString()}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FlightDetails;
