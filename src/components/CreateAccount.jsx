import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useDonor } from '../context/DonorContext';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import './CreateAccount.css';
import logo from '../images/logo.png';
import img1 from '../images/img1.png';
import img2 from '../images/img2.png';
import img3 from '../images/img3.png';

const CreateAccount = () => {
  const navigate = useNavigate();
  const { setDonorName } = useDonor();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegistration = (selectedRole) => {
    if (!username || !password) {
      toast.error('Please fill all fields');
      return;
    }

    setLoading(true);
    axios
      .post('http://localhost:5000/api/create-account', {
        username,
        password,
        role: selectedRole
      })
      .then((res) => {
        toast.success(res.data.message);
        setDonorName(username);
        setTimeout(() => {
          navigate(`/${selectedRole}`);
        }, 2000); // Delay for user to see the toast
      })
      .catch((err) => {
        toast.error(err.response?.data?.message || 'Registration failed');
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <div>
      <ToastContainer position="top-right" autoClose={3000} />
      
      <div className='logo-con'>
        <img src={logo} alt='logo' />
        <p>FeedNeedy</p>
      </div>

      <div className='cimg'>
        <img src={img1} alt='img1' />
        <img src={img2} alt='img2' />
        <img src={img3} alt='img3' />
      </div>

      <div className='main-con'>
        <p className='txt1'>Create an account</p>
        <div className='form-con' style={{ marginRight: '550px' }}>
          <label>UserName:</label><br />
          <input
            type='text'
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          /><br />

          <label>Password:</label><br />
          <input
            type='password'
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          /><br />

          <div className='wishbox'>
            <p>Do you wish to be?</p>
            <div className='wishbox-but'>
              <button onClick={() => handleRegistration('donor')} disabled={loading}>
                Donor
              </button>
              <button onClick={() => handleRegistration('receiver')} disabled={loading}>
                Receiver
              </button>
              <button onClick={() => handleRegistration('member')} disabled={loading}>
                Member
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateAccount;
