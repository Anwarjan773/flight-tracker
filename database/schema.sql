-- Create Airports Table
CREATE TABLE airports (
    iata_code VARCHAR(3) PRIMARY KEY,
    airport_name VARCHAR(255) NOT NULL,
    city VARCHAR(100),
    country VARCHAR(100),
    latitude DECIMAL(9, 6),
    longitude DECIMAL(9, 6)
);

-- Create Flights Table
CREATE TABLE flights (
    flight_id SERIAL PRIMARY KEY,
    flight_number VARCHAR(10) NOT NULL,
    airline VARCHAR(100) NOT NULL,
    departure_airport_iata VARCHAR(3) REFERENCES airports(iata_code),
    arrival_airport_iata VARCHAR(3) REFERENCES airports(iata_code),
    scheduled_departure TIMESTAMP WITH TIME ZONE NOT NULL,
    actual_departure TIMESTAMP WITH TIME ZONE,
    scheduled_arrival TIMESTAMP WITH TIME ZONE NOT NULL,
    actual_arrival TIMESTAMP WITH TIME ZONE,
    status VARCHAR(50) DEFAULT 'Scheduled', -- e.g., 'On Time', 'Delayed', 'Landed', 'Scheduled'
    aircraft_type VARCHAR(50),
    current_latitude DECIMAL(9, 6),
    current_longitude DECIMAL(9, 6),
    last_updated TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Indexes for faster search
CREATE INDEX idx_flights_departure ON flights(departure_airport_iata);
CREATE INDEX idx_flights_arrival ON flights(arrival_airport_iata);
CREATE INDEX idx_flights_date ON flights(scheduled_departure);
