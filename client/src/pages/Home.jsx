import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Search, Calendar } from 'lucide-react';
import FlightCard from '../components/FlightCard';

const Home = () => {
  const [airports, setAirports] = useState([]);
  const [searchParams, setSearchParams] = useState({
    departure: '',
    arrival: '',
    flightNumber: '',
    date: ''
  });
  const [flights, setFlights] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  useEffect(() => {
    // Fetch airports for dropdowns
    const fetchAirports = async () => {
      try {
        const res = await axios.get('http://localhost:3001/api/airports');
        setAirports(res.data);
      } catch (err) {
        console.error('Failed to fetch airports', err);
      }
    };
    fetchAirports();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSearched(true);
    try {
      const res = await axios.get('http://localhost:3001/api/flights/search', { params: searchParams });
      setFlights(res.data);
    } catch (err) {
      console.error('Search failed', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container">
      <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
        <h1 style={{ fontSize: '3rem', fontWeight: '800', marginBottom: '1rem', background: 'linear-gradient(to right, var(--primary), var(--secondary))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
          Track Any Flight
        </h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '1.25rem' }}>
          Real-time updates on flights worldwide.
        </p>
      </div>

      <div className="glass-panel" style={{ padding: '2rem', marginBottom: '3rem' }}>
        <form onSubmit={handleSearch} style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', alignItems: 'end' }}>
          
          <div className="input-group">
            <label>Departure Airport</label>
            <select 
              className="input"
              value={searchParams.departure}
              onChange={(e) => setSearchParams({...searchParams, departure: e.target.value})}
            >
              <option value="">Select Airport</option>
              {airports.map(a => (
                <option key={a.iata_code} value={a.iata_code}>{a.iata_code} - {a.city}</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>Arrival Airport</label>
            <select 
              className="input"
              value={searchParams.arrival}
              onChange={(e) => setSearchParams({...searchParams, arrival: e.target.value})}
            >
              <option value="">Select Airport</option>
              {airports.map(a => (
                <option key={a.iata_code} value={a.iata_code}>{a.iata_code} - {a.city}</option>
              ))}
            </select>
          </div>

          <div className="input-group">
            <label>Flight Number (Optional)</label>
            <input 
              type="text" 
              className="input" 
              placeholder="e.g. BA112"
              value={searchParams.flightNumber}
              onChange={(e) => setSearchParams({...searchParams, flightNumber: e.target.value})}
            />
          </div>

          <button type="submit" className="btn btn-primary" style={{ height: '46px' }}>
            <Search size={20} />
            Search Flights
          </button>
        </form>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>Loading flights...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '1.5rem' }}>
          {flights.length > 0 ? (
            flights.map(flight => (
              <FlightCard key={flight.flight_id} flight={flight} />
            ))
          ) : searched ? (
            <div style={{ gridColumn: '1/-1', textAlign: 'center', color: 'var(--text-muted)' }}>No flights found matching your criteria.</div>
          ) : null}
        </div>
      )}
    </div>
  );
};

export default Home;
