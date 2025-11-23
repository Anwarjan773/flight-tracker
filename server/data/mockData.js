const airports = [
  { iata_code: 'JFK', airport_name: 'John F. Kennedy International Airport', city: 'New York', country: 'USA', latitude: 40.6413, longitude: -73.7781 },
  { iata_code: 'LHR', airport_name: 'Heathrow Airport', city: 'London', country: 'UK', latitude: 51.4700, longitude: -0.4543 },
  { iata_code: 'DXB', airport_name: 'Dubai International Airport', city: 'Dubai', country: 'UAE', latitude: 25.2532, longitude: 55.3657 },
  { iata_code: 'HND', airport_name: 'Haneda Airport', city: 'Tokyo', country: 'Japan', latitude: 35.5494, longitude: 139.7798 },
  { iata_code: 'LAX', airport_name: 'Los Angeles International Airport', city: 'Los Angeles', country: 'USA', latitude: 33.9416, longitude: -118.4085 },
  { iata_code: 'CDG', airport_name: 'Charles de Gaulle Airport', city: 'Paris', country: 'France', latitude: 49.0097, longitude: 2.5479 },
];

const flights = [
  {
    flight_id: '1',
    flight_number: 'BA112',
    airline: 'British Airways',
    departure_airport_iata: 'JFK',
    arrival_airport_iata: 'LHR',
    scheduled_departure: '2023-10-27T18:30:00Z',
    actual_departure: '2023-10-27T18:45:00Z',
    scheduled_arrival: '2023-10-28T06:30:00Z',
    actual_arrival: null,
    status: 'In Air',
    aircraft_type: 'Boeing 777',
    current_latitude: 50.1,
    current_longitude: -15.2,
    last_updated: '2023-10-27T22:00:00Z'
  },
  {
    flight_id: '2',
    flight_number: 'EK201',
    airline: 'Emirates',
    departure_airport_iata: 'DXB',
    arrival_airport_iata: 'JFK',
    scheduled_departure: '2023-10-28T08:30:00Z',
    actual_departure: null,
    scheduled_arrival: '2023-10-28T14:25:00Z',
    actual_arrival: null,
    status: 'Scheduled',
    aircraft_type: 'Airbus A380',
    current_latitude: null,
    current_longitude: null,
    last_updated: '2023-10-28T01:00:00Z'
  },
  {
    flight_id: '3',
    flight_number: 'JL006',
    airline: 'Japan Airlines',
    departure_airport_iata: 'HND',
    arrival_airport_iata: 'JFK',
    scheduled_departure: '2023-10-28T11:05:00Z',
    actual_departure: '2023-10-28T11:15:00Z',
    scheduled_arrival: '2023-10-28T10:00:00Z', // Arrives same day local time due to timezone, but UTC is different. Keeping simple strings for now.
    actual_arrival: null,
    status: 'In Air',
    aircraft_type: 'Boeing 787',
    current_latitude: 45.0,
    current_longitude: 160.0,
    last_updated: '2023-10-28T14:00:00Z'
  },
  {
    flight_id: '4',
    flight_number: 'AF007',
    airline: 'Air France',
    departure_airport_iata: 'JFK',
    arrival_airport_iata: 'CDG',
    scheduled_departure: '2023-10-27T19:30:00Z',
    actual_departure: '2023-10-27T19:30:00Z',
    scheduled_arrival: '2023-10-28T08:00:00Z',
    actual_arrival: '2023-10-28T07:50:00Z',
    status: 'Landed',
    aircraft_type: 'Boeing 777',
    current_latitude: 49.0097,
    current_longitude: 2.5479,
    last_updated: '2023-10-28T08:05:00Z'
  }
];

module.exports = { airports, flights };
