import React, { useEffect, useState } from 'react';

const DonorTimer = ({ timePrepared, spoilAfterHours = 3 }) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    if (!timePrepared) {
      setTimeLeft('⚠️ Missing timePrepared');
      return;
    }

    const preparedDate = new Date(timePrepared);
    if (isNaN(preparedDate.getTime())) {
      setTimeLeft('⚠️ Invalid time format');
      return;
    }

    const interval = setInterval(() => {
      const now = new Date();
      const spoilTime = new Date(preparedDate.getTime() + spoilAfterHours * 60 * 60 * 1000);
      const diff = spoilTime - now;

      if (diff <= 0) {
        setTimeLeft('⛔ Food is likely spoiled');
        clearInterval(interval);
        return;
      }

      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff / (1000 * 60)) % 60);
      const seconds = Math.floor((diff / 1000) % 60);

      setTimeLeft(`${hours}h ${minutes}m ${seconds}s`);
    }, 1000);

    return () => clearInterval(interval);
  }, [timePrepared, spoilAfterHours]);

  return (
    <div style={styles.container}>
      <strong>🕒 Time until food expiry:</strong>
      <div style={styles.timer}>{timeLeft}</div>
    </div>
  );
};

const styles = {
  container: {
    background: '#fff9f9',
    border: '2px solid #ff6b6b',
    borderRadius: '12px',
    padding: '1rem',
    marginBottom: '1rem',
    fontFamily: 'Segoe UI, sans-serif',
    boxShadow: '0 0 8px rgba(255, 107, 107, 0.2)',
    maxWidth: '90%',
    width: '500px',
    marginTop: '50px',
    marginLeft: 'auto',
    marginRight: 'auto',
    transition: 'background 0.3s ease'
  },
  timer: {
    fontSize: '1.4rem',
    color: '#d43f3f',
    marginTop: '0.5rem',
    fontWeight: 'bold'
  }
};

export default DonorTimer;
