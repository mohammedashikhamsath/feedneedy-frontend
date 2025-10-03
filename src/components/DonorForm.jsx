import React, { useState } from 'react';
import axios from 'axios';
import './CreateAccount.css';
import './DonorForm.css';
import logo from '../images/logo.png';
import line1 from '../images/line1.png';
import line2 from '../images/line2.png';
import { useNavigate } from 'react-router-dom';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { socket } from '../socket'; 
const CreateAccount = () => {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);
  const [formData, setFormData] = useState({
    foodName: '',
    timePrepared: '',
    slotTime: '',
    quantity: '',
    pickupLocation: '',
    donorName: 'Surya',
    imageFile: null,
    lat: null,
    lng: null,
  });

  const [isFoodSafe, setIsFoodSafe] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showDonateBtn, setShowDonateBtn] = useState(false);
  const [freshnessMessage, setFreshnessMessage] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    setFormData({ ...formData, imageFile: e.target.files[0] });
  };

  const handleUploadClick = () => {
    setShowPopup(true);
    setFreshnessMessage('');
    setIsFoodSafe(null);
    setShowDonateBtn(false);
  };

  const handleFreshnessCheck = async () => {
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const { latitude, longitude } = pos.coords;
      const data = new FormData();
      for (let key in formData) {
        if (key !== 'imageFile') {
          data.append(key, formData[key]);
        }
      }
      data.append('image', formData.imageFile);
      data.append('location[type]', 'Point');
      data.append('location[coordinates][]', longitude); // lng first
      data.append('location[coordinates][]', latitude);  // then lat

      setFormData(prev => ({ ...prev, lat: latitude, lng: longitude }));

      try {
        await axios.post('http://localhost:5000/api/donate', data);
        setIsFoodSafe(true);
        setShowDonateBtn(true);
        setFreshnessMessage(' Looks fresh! Safe to donate.');
        toast.success('Food is fresh and safe!');
      } catch (err) {
        setIsFoodSafe(false);
        setShowDonateBtn(false);
        setFreshnessMessage(' Might be spoiled. Do not donate this food.');
        toast.error('Food is spoiled! Cannot donate.');
      }
    }, () => {
      toast.error('Could not fetch location.');
    });
  };

  const handleDonationSubmit = async (e) => {
  e.preventDefault();
  if (!isFoodSafe) {
    toast.error('Food failed safety check — cannot donate.');
    return;
  }
  setIsSubmitting(true);
  try {
    const data = new FormData();
    for (let key in formData) {
      if (key !== 'imageFile') {
        data.append(key, formData[key]);
      }
    }
    data.append('image', formData.imageFile);
    data.append('location[type]', 'Point');
    data.append('location[coordinates][]', formData.lng);
    data.append('location[coordinates][]', formData.lat);

    const res = await axios.post('http://localhost:5000/api/donate', data);

    const { donationId } = res.data; // backend should return this
    if (donationId) {
      socket.emit('join-donation-room', donationId);
    }

    toast.success('Donation submitted successfully!');
    setTimeout(() => {
    const now = new Date();
const [hours, minutes] = formData.timePrepared.split(':').map(Number);

const preparedDate = new Date();
preparedDate.setFullYear(now.getFullYear());
preparedDate.setMonth(now.getMonth());
preparedDate.setDate(now.getDate()); // force today
preparedDate.setHours(hours);
preparedDate.setMinutes(minutes);
preparedDate.setSeconds(0);
preparedDate.setMilliseconds(0);

navigate('/donor', {
  state: { timePrepared: preparedDate.toISOString() }
});

  }, 2000);
  } catch (err) {
    toast.error('Something went wrong!');
  } finally {
    setIsSubmitting(false);
  }
};

  return (
    <div>
      <ToastContainer position="top-right" autoClose={3000} />
      <div className='logo-con'>
        <img src={logo} alt='logo' />
        <p>FeedNeedy</p>
      </div>
      <div className='line-con'>
        <img className='line1' src={line1} alt='line1' />
        <img className='line2' src={line2} alt='line2' />
      </div>

      <div className='main-con'>
        <p className='txt' style={{ fontSize: '25px', marginTop: '-20px' }}>
          “you don’t just donate food, you donate love”
        </p>
        <div className="form-con1">
          <form onSubmit={handleDonationSubmit}>
            <label>Food Name:</label>
            <input name="foodName" type="text" onChange={handleChange} />
            <label>Time Prepared:</label>
            <input name="timePrepared" type="time" onChange={handleChange} />
            <label>Slot Time Select:</label>
            <input name="slotTime" type="time" onChange={handleChange} />
            <label>Quantity:</label>
            <input name="quantity" type="number" onChange={handleChange} />
            <label>Pickup Location:</label>
            <input name="pickupLocation" type="text" onChange={handleChange} />
            <label>Upload Image:</label>
            <button type='button' className='ubut' onClick={handleUploadClick}>+</button>
            {formData.imageFile && <p style={{ fontSize: '12px' }}>Food selected: {formData.imageFile.name}</p>}

            {showDonateBtn && (
              <div className='dbut'>
                <button type="submit" disabled={isSubmitting}>
                  Donate Now
                </button>
              </div>
            )}
          </form>
        </div>
      </div>

      {showPopup && (
        <div className="popup-container">
          <div className="popup">
            <p>AI Freshness Check</p>
            <p>Upload food photo to detect if it's fresh or spoiled.</p>
            <input className="file-upload" type="file" accept="image/*" onChange={handleImageUpload} />
            <div className='scon'>
              <p className='smsg' style={{ marginTop: '20px', fontWeight: 'bold' }}>
                {freshnessMessage || 'Is it safe?'}
              </p>
            </div>
            <div className="popup-buttons">
              {!freshnessMessage && (
                <button className="safe" onClick={handleFreshnessCheck}>
                  Run Check
                </button>
              )}
              {isFoodSafe && (
                <button className="safe" onClick={() => setShowPopup(false)}>
                  Proceed to Donate
                </button>
              )}
              {!isFoodSafe && freshnessMessage && (
                <button className="not-safe" style={{
                  backgroundColor: '#4B2323',
                  color: 'white',
                  padding: '10px 15px',
                  marginTop: '10px',
                  border: 'none',
                  borderRadius: '5px',
                  cursor: 'pointer'
                }} onClick={() => navigate('/donor')}>
                  Go to Donor Dashboard
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateAccount;
