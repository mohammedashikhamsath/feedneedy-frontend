import React, { useState } from 'react';
import './NewComm.css';
import logo from '../images/logo.png';
import img1 from '../images/img1.png';
import img2 from '../images/img2.png';
import img3 from '../images/img3.png';

const ExisComm = () => {
  const [member, setMember] = useState('');
  const [members, setMembers] = useState([]);

  const handleAddMember = () => {
    if (member.trim()) {
      setMembers([...members, member.trim()]);
      setMember('');
    }
  };

  return (
    <div>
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
        <p className='txt'>Create a New Community</p>
        <div className='form-con3' style={{ height: 'auto' }}>
          <form>
            <label>Choose Locality: </label>
            <input type='text' /><br />

            <label>Create group name:</label>
            <input type='text' /><br />

            <label>Add Members:</label><br />
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <input
                type='text'
                value={member}
                onChange={(e) => setMember(e.target.value)}
              />
              <button
                type='button'
                className='cbut1'
                onClick={handleAddMember}
              >
                +
              </button>
            </div>
            {members.length > 0 && (
              <ul style={{ marginTop: '10px', paddingLeft: '20px' }} className='member-list'>
                {members.map((mem, index) => (
                  <li key={index}>{mem}</li>
                ))}
              </ul>
            )}
          </form>

          <div className='jbut' style={{ marginTop: '20px' }}>
            <button>Create</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExisComm;
