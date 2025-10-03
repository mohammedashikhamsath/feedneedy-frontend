import React, { useState, useEffect } from 'react';
import './DonorDashboard.css';
import logo from '../images/logo.png';
import line1 from '../images/line1.png';
import line2 from '../images/line2.png';
import { useNavigate } from 'react-router-dom';
import { useDonor } from '../context/DonorContext';
import MapDisplay from './MapDisplay';
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import { socket } from '../socket';
import 'react-toastify/dist/ReactToastify.css';
import DonorTimer from './DonorTimer';
import { useLocation } from 'react-router-dom';
const DonorDashboard = () => {
  const navigate = useNavigate();
  const { donorName } = useDonor();
  const [location, setLocation] = useState({ lat: null, lng: null });
  const [communityPins, setCommunityPins] = useState([]);
  const Location = useLocation();
const timePrepared = Location.state?.timePrepared;

  // 📍 Get user's current location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      pos => setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      err => {
        console.error('Geo error:', err);
        alert('Location access is required to view nearby communities.');
      },
      { enableHighAccuracy: true }
    );
  }, []);
  useEffect(() => {
  socket.on('donation-claimed', data => {
    toast.info(`🎉 ${data.message}`, {
      position: 'top-right',
      autoClose: 4000,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true
    });
  });

  return () => {
    socket.off('donation-claimed');
  };
}, []);

  // 🌐 Fetch nearby communities whenever location updates
  useEffect(() => {
    if (location.lat && location.lng) {
      axios.get('http://localhost:5000/api/community/nearby', {
        params: { lat: location.lat, lng: location.lng, radius: 5 }
      })
        .then(res => {
          const formattedPins = res.data.map((c, idx) => {
            const offset = (idx % 10) * 0.0001; // avoid overlap, minimal shift
            return {
              id: `${c._id || idx}-${idx}`, // ensure unique key
              label: c.groupName,
              lat: c.location.coordinates[1] + offset,
              lng: c.location.coordinates[0] + offset,
              type: 'community'
            };
          });
          setCommunityPins(formattedPins);
        })
        .catch(err => {
          console.error('Error fetching communities:', err);
          alert('Failed to load nearby communities.');
        });
    }
  }, [location]);

  // 🚀 Navigate to donor form
  const goToDonationForm = () => {
    navigate('/donorform');
  };
  return (

    <div>
      <ToastContainer />
      {/* Header */}
      <div className='logo-con'>
        <img src={logo} alt='logo' />
        <p>FeedNeedy</p>
      </div>
      <div className='line-con'>
        <img className='line1' src={line1} alt='line1' />
        <img className='line2' src={line2} alt='line2' />
      </div>

      {/* Dashboard */}
      <div className='dashboard-container'>
        <p className='welcome-text'>Welcome Back, {donorName || 'Donor'}</p>
        <p className='quote'>“Every meal you share is a step toward someone’s hope.”</p>

        {/* Action Cards */}
        <div className='action-cards'>
          <div className='card donate'>
            <h3>Donate Food</h3>
            <p>Help us reduce food waste. Click below to donate fresh meals.</p>
            <button onClick={goToDonationForm}>Donate Now</button>
          </div>
        </div>
        {timePrepared && (
  <DonorTimer timePrepared={timePrepared} spoilAfterHours={3} />
)}

        {/* Map Section */}
        <div className='map-section'>
          {location.lat && location.lng ? (
            <MapDisplay
              center={location}
              markers={[
                {
                  id: 'donor-location',
                  label: 'Your Location',
                  lat: location.lat,
                  lng: location.lng,
                  type: 'donor'
                },
                ...communityPins
              ]}
              zoom={13}
            />
          ) : (
            <p>📍 Fetching your location…</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default DonorDashboard;
