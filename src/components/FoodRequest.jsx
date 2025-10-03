import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './FoodRequest.css';

const FoodRequest = () => {
  const [form2, setForm2] = useState({
    count: '',
    foodType: '',
    restrictions: '',
    timeSlot: '',
    address2: ''
  });

  const navigate = useNavigate();

  const handleChange = e => {
    const { name, value } = e.target;
    setForm2(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async () => {
    try {
      const res = await axios.post('http://localhost:5000/api/request/match', form2);
      const { requestId, matches } = res.data;

      localStorage.setItem('latestRequestId', requestId);
      console.log('Request ID:', requestId);
      console.log('Matches found:', matches);

      alert('Request submitted successfully!');
      setForm2({ count: '', foodType: '', restrictions: '', timeSlot: '', address2: '' });
      navigate('/receiverdashboard');
    } catch (err) {
      console.error('Request error:', err);
      alert('Request failed.');
    }
  };

  return (
    <div className="food-request">
      <h2>🍽️ Food Request</h2>
      <input
        type="text"
        name="count"
        placeholder="Number of people to feed"
        value={form2.count}
        onChange={handleChange}
      />

      <select name="foodType" value={form2.foodType} onChange={handleChange}>
        <option value="">Food Type</option>
        <option value="veg">Vegetarian</option>
        <option value="nonveg">Non-Vegetarian</option>
      </select>

      <input
        type="text"
        name="restrictions"
        placeholder="Restrictions (if any)"
        value={form2.restrictions}
        onChange={handleChange}
      />

      <input
        type="text"
        name="timeSlot"
        placeholder="Preferred Time Slot"
        value={form2.timeSlot}
        onChange={handleChange}
      />

      <input
        type="text"
        name="address2"
        placeholder="Delivery Location"
        value={form2.address2}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>
        Submit Request ✅
      </button>
    </div>
  );
};

export default FoodRequest;
