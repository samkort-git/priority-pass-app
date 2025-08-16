import React, { useState } from 'react';
import './App.css';

function App() {
  const [flightDetails, setFlightDetails] = useState({ flight: 'BA123', departure: '10:00 AM' });
  const [eta, setEta] = useState('45 mins to airport');
  const [recommendedDeparture, setRecommendedDeparture] = useState('8:00 AM');

  const handleBookTaxi = () => {
    alert('Taxi booked! Confirmation sent.');
  };

  return (
    <div className="App">
      <header>Airport Transport Integration</header>
      <section>
        <h2>Flight Details</h2>
        <p>Flight: {flightDetails.flight}</p>
        <p>Departure: {flightDetails.departure}</p>
      </section>
      <section>
        <h2>Transport Options</h2>
        <p>Estimated Arrival Time: {eta}</p>
        <p>Recommended Departure: {recommendedDeparture}</p>
        <button onClick={handleBookTaxi}>Book Taxi</button>
      </section>
      <section>
        <h2>Shared Inventory</h2>
        <p>Priority Pass Lounge: Available</p>
        <p>Taxi Availability: High</p>
      </section>
    </div>
  );
}

export default App;