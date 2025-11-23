# Flight Tracker Application

A modern, real-time flight tracking application built with React and Node.js.

## Features

- **Search Flights**: Look up flights by departure/arrival airports, flight number, or date.
- **Flight Details**: View detailed information including status, aircraft type, and scheduled/actual times.
- **Interactive UI**: Premium dark-themed design with glassmorphism effects.
- **Mock Backend**: Simulates real-world flight data for development.

## Tech Stack

- **Frontend**: React, Vite, Vanilla CSS (Variables & Flexbox/Grid), React Router
- **Backend**: Node.js, Express
- **Database**: PostgreSQL (Schema provided)

## Getting Started

### Prerequisites

- Node.js installed
- Git installed

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/Anwarjan773/flight-tracker.git
    ```

2.  **Setup Backend**:
    ```bash
    cd server
    npm install
    npm run start
    ```
    Server runs on `http://localhost:3001`.

3.  **Setup Frontend**:
    ```bash
    cd client
    npm install
    npm run dev
    ```
    Client runs on `http://localhost:5173` (or similar).

## Project Structure

- `/client`: React frontend application
- `/server`: Express backend API
- `/database`: SQL schema files

## License

MIT
