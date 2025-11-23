const express = require('express');
const cors = require('cors');
const { flights, airports } = require('./data/mockData');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Helper to find airport by code
const getAirport = (code) => airports.find(a => a.iata_code === code);

// GET /api/airports - List all airports (for dropdowns)
app.get('/api/airports', (req, res) => {
  res.json(airports);
});

// GET /api/flights/search
app.get('/api/flights/search', (req, res) => {
  const { departure, arrival, flightNumber, date } = req.query;

  let results = flights;

  if (flightNumber) {
    results = results.filter(f => f.flight_number.toLowerCase().includes(flightNumber.toLowerCase()));
  }

  if (departure) {
    results = results.filter(f => f.departure_airport_iata === departure);
  }

  if (arrival) {
    results = results.filter(f => f.arrival_airport_iata === arrival);
  }

  // Simple date filtering (checking if scheduled departure starts with the date string)
  if (date) {
    results = results.filter(f => f.scheduled_departure.startsWith(date));
  }

  // Enrich data with airport details
  const enrichedResults = results.map(f => ({
    ...f,
    departure_airport: getAirport(f.departure_airport_iata),
    arrival_airport: getAirport(f.arrival_airport_iata)
  }));

  res.json(enrichedResults);
});

// GET /api/flights/:flightId
app.get('/api/flights/:flightId', (req, res) => {
  const { flightId } = req.params;
  const flight = flights.find(f => f.flight_id === flightId);

  if (!flight) {
    return res.status(404).json({ message: 'Flight not found' });
  }

  const enrichedFlight = {
    ...flight,
    departure_airport: getAirport(flight.departure_airport_iata),
    arrival_airport: getAirport(flight.arrival_airport_iata)
  };

  res.json(enrichedFlight);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
