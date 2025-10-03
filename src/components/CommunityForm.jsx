import React, { useEffect, useState } from 'react';
import axios from 'axios';
import logo from '../images/logo.png';
import './CommunityForm.css';
import line1 from '../images/line1.png';
import line2 from '../images/line2.png';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import {
  RadialBarChart,
  RadialBar,
  PolarAngleAxis,
  ResponsiveContainer,
} from 'recharts';

const CommunityForm = () => {
  const [showPop, setShowPop] = useState(false);
  const [formType, setFormType] = useState(null);
  const [members, setMembers] = useState([]);
  const [memberName, setMemberName] = useState('');
  const [joinedCommunity, setJoinedCommunity] = useState(false);

  const [mainForm, setMainForm] = useState({ name: '', phone: '', location: '' });
  const [locality, setLocality] = useState('');
  const [groupName, setGroupName] = useState('');
  const [teamId, setTeamId] = useState('');
  const [teamOptions, setTeamOptions] = useState([]);
  const [contributionData, setContributionData] = useState([]);
  const [coordinates, setCoordinates] = useState({ lat: null, lng: null });

  // 📍 Get geolocation for community creation
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      pos => setCoordinates({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
      err => console.error('Geo error:', err),
      { enableHighAccuracy: true }
    );
  }, []);

  // 🔁 Fetch communities by locality when joining
  useEffect(() => {
    if (formType === 'join' && locality.trim()) {
      axios.get('http://localhost:5000/api/community/list', { params: { locality } })
        .then(res => setTeamOptions(res.data))
        .catch(err => {
          console.error(err);
          toast.error('Failed to fetch existing communities.');
        });
    }
  }, [locality, formType]);

  // 📊 Fetch contribution data
  useEffect(() => {
    if (joinedCommunity) {
      axios.get('http://localhost:5000/api/community/contributions')
        .then(res => setContributionData(res.data))
        .catch(err => {
          console.error(err);
          toast.error('Failed to load contribution data.');
        });
    }
  }, [joinedCommunity]);

  const handleAddMember = () => {
    if (memberName.trim()) {
      setMembers(prev => [...prev, memberName]);
      setMemberName('');
    } else {
      toast.warning('Enter member name before adding.');
    }
  };

  const handleSubmitMember = async () => {
    try {
      if (!teamId) return toast.warning('Select a valid team to join.');

      await axios.post('http://localhost:5000/api/member/join', {
        ...mainForm,
        joinedTeam: teamId
      });

      toast.success('Joined community successfully!');
      setJoinedCommunity(true);
      setFormType(null);
      setMainForm({ name: '', phone: '', location: '' });
    } catch (err) {
      console.error('Joining failed', err);
      toast.error('Failed to join the community');
    }
  };

  const handleSubmitCommunity = async () => {
    try {
      if (!coordinates.lat || !coordinates.lng) {
        toast.error('Unable to get your location.');
        return;
      }

      const res = await axios.post('http://localhost:5000/api/community/create', {
        locality,
        groupName,
        memberNames: members,
        coordinates
      });
      const createdCommunity = res.data.community;
      localStorage.setItem('communityId', createdCommunity._id);
      toast.success('Community created successfully!');
      setJoinedCommunity(true);
      setFormType(null);
      setLocality('');
      setGroupName('');
      setMembers([]);
    } catch (err) {
      console.error('Community creation failed', err);
      toast.error('Failed to create community');
    }
  };
  return (
    <div>
      <div className='logo-con'>
        <img src={logo} alt='logo' />
        <p>FeedNeedy</p>
      </div>

      <div className='line-con'>
        <img className='line1' src={line1} alt='line1' />
        <img className='line2' src={line2} alt='line2' />
      </div>

      <div className='main-con'>
        <p className='txt' style={{ fontSize: '22px' }}>
          Join the mission.<br />
          Become a Member of our caring community and help<br />
          serve those in need.
        </p>

        {/* ✨ FORM AREA */}
        <div className='formArea'>
          {!formType && !joinedCommunity && (
            <div className='form-con2'>
              <form>
                <label>Name:</label>
                <input
                  type='text'
                  value={mainForm.name}
                  onChange={e => setMainForm({ ...mainForm, name: e.target.value })}
                />
                <label>Phone Number:</label>
                <input
                  type='number'
                  value={mainForm.phone}
                  onChange={e => setMainForm({ ...mainForm, phone: e.target.value })}
                />
                <label>Location:</label>
                <input
                  type='text'
                  value={mainForm.location}
                  onChange={e => setMainForm({ ...mainForm, location: e.target.value })}
                />
                <div className='cbut'>
                  <p>Click here to<br /> become a member</p>
                  <button type='button' onClick={() => setShowPop(true)}>+</button>
                </div>
              </form>
            </div>
          )}

          {formType === 'join' && !joinedCommunity && (
            <div className='form-con3'>
              <p className='txt' style={{fontSize:'28px',color:'#3E0808'}}>Join an Existing Community</p>
              <form style={{marginTop:'-50px'}}>
                <label>Choose Locality:</label>
                <input type='text' value={locality} onChange={e => setLocality(e.target.value)} />
                <label>Existing Team:</label>
                <select value={teamId} onChange={e => setTeamId(e.target.value)}>
                <option value="">-- Select Team --</option>
                {teamOptions.length === 0 ? (
                  <option disabled>No communities found in this locality</option>
                ) : (
                  teamOptions.map(team => (
                    <option key={team._id} value={team._id}>
                      {team.groupName}
                    </option>
                  ))
                )}
              </select>
              </form>
              <div className='jbut'>
                <button onClick={handleSubmitMember}>Join</button>
              </div>
            </div>
          )}

          {formType === 'create' && !joinedCommunity && (
            <div className='form-con3' style={{ marginTop: '5px' }}>
              <p className='txt' style={{ fontSize: '28px', color: '#3E0808' }}>Create a New Community</p>
              <form style={{ marginTop: '-50px' }}>
                <label>Choose Locality:</label>
                <input
                  type='text'
                  value={locality}
                  onChange={e => setLocality(e.target.value)}
                />
                <label>Group Name:</label>
                <input
                  type='text'
                  value={groupName}
                  onChange={e => setGroupName(e.target.value)}
                />
                <label>Add Members:</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <input
                    type='text'
                    value={memberName}
                    onChange={e => setMemberName(e.target.value)}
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
                  <div className='member-box'>
                    <ul className='member-list'>
                      {members.map((mem, index) => (
                        <li key={index}>{mem}</li>
                      ))}
                    </ul>
                  </div>
                )}
                <div className='jbut'>
                  <button onClick={handleSubmitCommunity} style={{marginTop:'25px'}}>Create Community</button>
                </div>
              </form>
            </div>
          )}

        </div>

        {showPop && (
          <>
            <div className='overlay' onClick={() => setShowPop(false)}></div>
            <div className='popup-container'>
              <div className='pop'>
                <button
                  onClick={() => {
                    setFormType('join');
                    setShowPop(false);
                  }}
                  style={{ borderBottom: '2px solid #fff', paddingBottom: '20px' }}
                >
                  Join an existing community
                </button>
                <button
                  onClick={() => {
                    setFormType('create');
                    setShowPop(false);
                  }}
                >
                  Create a new community
                </button>
              </div>
            </div>
          </>
        )}

        {joinedCommunity && (
          <div className='contribution-section'>
            <p style={{ fontSize: '28px', color: '#441313' }}>Community Contribution</p>
            <div className='cards-chart'>
              <div className='contribution-cards'>
                {contributionData.map((item, idx) => (
                  <div className='contribution-card' key={idx}>
                    <div className='percentage-badge' style={{ backgroundColor: item.fill }}>
                      {item.value}%
                    </div>
                    <p className='team-name'>{item.name}</p>
                  </div>
                ))}
              </div>
              <div className='contribution-chart'>
                <ResponsiveContainer width={300} height={300}>
                  <RadialBarChart
                    innerRadius='50%'
                    outerRadius='100%'
                    data={contributionData}
                    startAngle={90}
                    endAngle={-270}
                  >
                    <PolarAngleAxis type='number' domain={[0, 100]} angleAxisId={0} tick={false} />
                    <RadialBar minAngle={15} background clockWise dataKey='value' />
                  </RadialBarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CommunityForm;
