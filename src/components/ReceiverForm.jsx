import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import './ReceiverForm.css'
const ReceiverForm = () => {
  const [form1, setForm1] = useState({
    name: '',
    contact: '',
    type: '',
    proof: null,
    address: '',
    lat: '',
    lng: ''
  });

  const navigate = useNavigate();

  const handleForm1Change = ({ target }) => {
    const { name, value, files } = target;
    setForm1(prev => ({
      ...prev,
      [name]: files ? files[0] : value
    }));
  };

  const handleUseLocation = () => {
    navigator.geolocation.getCurrentPosition(
      pos => {
        setForm1(prev => ({
          ...prev,
          lat: pos.coords.latitude,
          lng: pos.coords.longitude
        }));
        alert('Location added ✔️');
      },
      err => {
        console.error('Location error:', err);
        alert('Unable to fetch location');
      }
    );
  };

  const handleFinish = async () => {
    try {
      const data = new FormData();
      Object.entries(form1).forEach(([key, value]) => {
        data.append(key, value);
      });

      await axios.post('http://localhost:5000/api/receiver/register', data, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      alert('Receiver details submitted!');
      navigate('/receiverdashboard');
    } catch (err) {
      console.error('Registration error:', err);
      alert('Failed to submit receiver info');
    }
  };

  return (
    <div className='rec-form' style={{ padding: '2rem'}}>
      <h2>Receiver Registration</h2>
      <input type='text' name="name" placeholder="Name" onChange={handleForm1Change} /><br /><br />
      <input name="contact" placeholder="Contact" onChange={handleForm1Change} /><br /><br />
      <select name="type" onChange={handleForm1Change}>
        <option value="">Receiver Type</option>
        <option value="individual">Individual</option>
        <option value="organization">Organization</option>
      </select><br /><br />
      <input type="file" name="proof" onChange={handleForm1Change} /><br /><br />
      <input name="address" placeholder="Address/Location" onChange={handleForm1Change} /><br /><br />
      <button onClick={handleUseLocation}>📍 Use Current Location</button><br /><br />
      <button onClick={handleFinish}>Finish</button>
    </div>
  );
};

export default ReceiverForm;
