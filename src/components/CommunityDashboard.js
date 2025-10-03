import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';
import { toast, ToastContainer } from 'react-toastify';
import { socket } from '../socket';
import 'react-toastify/dist/ReactToastify.css';
import './CommunityDashboard.css'
const CommunityDashboard = () => {
  const [communities, setCommunities] = useState([]);
  const [chartData, setChartData] = useState([]);
  const [activeTab, setActiveTab] = useState('overview');
  const [loading, setLoading] = useState(true);
  const communityId = localStorage.getItem('communityId');

  useEffect(() => {
    if (!communityId) {
      toast.error('⚠️ No community ID found. Please create or join a community first.');
      setLoading(false);
      return;
    }

    // ⏱ Delay socket registration for stability
    const registerSocket = setTimeout(() => {
      axios.post('http://localhost:5000/api/community/socket', { communityId }, {
        headers: { 'x-socket-id': socket.id }
      }).then(() => {
        console.log('✅ Socket registered for community:', communityId);
      }).catch(err => {
        console.error('❌ Socket registration failed:', err);
        toast.error('Could not register socket for community.');
      });
    }, 500);

    // 🧭 Socket event listeners
    const handleDonationClaimed = data => {
      console.log('📬 donation-claimed:', data);
      toast.success(`🎉 ${data.message}`, { position: 'top-left', autoClose: 4000 });
      loadDashboard();
    };

    const handleNewDonation = data => {
      console.log('📥 new-donation received in dashboard:', data);
      toast.info(`🍱 New donation: ${data.foodName} (${data.quantity}) at ${data.pickupLocation}`, {
        position: 'top-right',
        autoClose: 10000
      });
      loadDashboard();
    };

    socket.on('donation-claimed', handleDonationClaimed);
    socket.on('new-donation', handleNewDonation);

    return () => {
      clearTimeout(registerSocket);
      socket.off('donation-claimed', handleDonationClaimed);
      socket.off('new-donation', handleNewDonation);
    };
  }, [communityId]);

  const loadDashboard = async () => {
    setLoading(true);
    try {
      const [communityRes, chartRes] = await Promise.all([
        axios.get('http://localhost:5000/api/community/list'),
        axios.get('http://localhost:5000/api/community/contributions')
      ]);
      setCommunities(communityRes.data);
      setChartData(chartRes.data);
    } catch (err) {
      console.error('❌ Dashboard load failed:', err);
      toast.error('Could not load dashboard data.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (communityId) loadDashboard();
  }, [communityId]);

  if (loading) return <div className="community-dashboard"><h2>⏳ Loading dashboard...</h2></div>;

  return (
    <div className="community-dashboard">
      <ToastContainer limit={5} position="top-right" newestOnTop pauseOnHover />
      <h2>🌐 Community Dashboard</h2>

      <div className="tabs">
        <button onClick={() => setActiveTab('overview')}>Overview</button>
        <button onClick={() => setActiveTab('members')}>Members</button>
        <button onClick={() => setActiveTab('charts')}>Charts</button>
      </div>

      {activeTab === 'overview' && (
        <ul className="community-list">
          {communities.map(c => (
            <li key={c._id}>
              <strong>{c.groupName}</strong> in {c.locality} — 💰 {c.contribution || 0} pts
            </li>
          ))}
        </ul>
      )}

      {activeTab === 'members' && (
        <ul className="member-list">
          {communities.map(c => (
            <li key={c._id}>
              <strong>{c.groupName}</strong>:
              <ul>
                {c.members?.map(m => <li key={m._id}>👤 {m.name}</li>)}
              </ul>
            </li>
          ))}
        </ul>
      )}

      {activeTab === 'charts' && (
        <BarChart width={600} height={300} data={chartData}>
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Bar dataKey="value" fill="#00C49F" />
        </BarChart>
      )}
    </div>
  );
};

export default CommunityDashboard;
