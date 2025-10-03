import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './ReceiverDashboard.css';

const ReceiverDashboard = () => {
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const receiverId = localStorage.getItem('receiverId') || '123456';
        const res = await axios.get(`http://localhost:5000/api/request/matches/${receiverId}`);
        setMatches(res.data.matches || []);
      } catch (err) {
        console.error('Error fetching matches:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  return (
    <div className="receiver-dashboard">
      <h2>📦 Receiver Dashboard</h2>
      <p>Welcome! You can now request food and view your donation matches below.</p>

      <Link to="/requestform">
        <button className="request-button">
          Request Food 🍱
        </button>
      </Link>

      <div className="matches-section">
        <h3>🧾 Matched Donations</h3>
        {loading ? (
          <p>Loading matches...</p>
        ) : matches.length === 0 ? (
          <p>No matches yet. Submit a request to find nearby donors.</p>
        ) : (
          <ul className="match-list">
            {matches.map((donor, idx) => (
              <li key={idx} className="match-card">
                <strong>{donor.name}</strong><br />
                <span>🍽️ Food Type: {donor.foodType}</span><br />
                <span>📍 Location: {donor.location}</span><br />
                <span>📞 Contact: {donor.contact}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
};

export default ReceiverDashboard;
