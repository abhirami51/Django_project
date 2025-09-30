'use client';
import { useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';

export default function DashboardPage() {
  const searchParams = useSearchParams();
  const facebookId = searchParams.get('facebook_id');
  const [user, setUser] = useState(null);
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchUser = async () => {
      if (!facebookId) {
        setMessage('User not logged in');
        return;
      }

      try {
        const res = await fetch(`http://127.0.0.1:8000/api/users/current/?facebook_id=${facebookId}`);
        const data = await res.json();
        if (res.ok) setUser(data);
        else setMessage(data.error);
      } catch (err) {
        setMessage(`Network error: ${err.message}`);
      }
    };
    fetchUser();
  }, [facebookId]);

  const handleDownload = () => {
    window.open('http://127.0.0.1:8000/api/users/export/', '_blank');
  };

  if (message) return <p style={{ textAlign: 'center', marginTop: '50px', color: 'red' }}>{message}</p>;
  if (!user) return <p style={{ textAlign: 'center', marginTop: '50px' }}>Loading...</p>;

  return (
    <div style={{ display: 'flex', height: '100vh', fontFamily: 'Arial, sans-serif' }}>
      {/* Sidebar */}
      <div style={{
        width: '220px',
        backgroundColor: '#111827',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        padding: '20px'
      }}>
        <h2 style={{ fontSize: '22px', marginBottom: '30px' }}>Dashboard</h2>
        <a href="#" style={{ marginBottom: '20px', color: '#fff', textDecoration: 'none' }}>Home</a>
        <a href="#" style={{ marginBottom: '20px', color: '#fff', textDecoration: 'none' }}>Users</a>
        <a href="#" style={{ marginBottom: '20px', color: '#fff', textDecoration: 'none' }}>Settings</a>
      </div>

      {/* Main content */}
      <div style={{ flex: 1, backgroundColor: '#f3f4f6', padding: '40px' }}>
        {/* Navbar */}
        <div style={{
          height: '60px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '40px',
          padding: '0 20px',
          backgroundColor: '#fff',
          borderRadius: '10px',
          boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
        }}>
          <h1 style={{ fontSize: '24px', fontWeight: 'bold' }}>Welcome, {user.full_name}</h1>
          <p style={{ fontSize: '16px', color: '#555' }}>{new Date().toLocaleDateString()}</p>
        </div>

        {/* User Info Card */}
        <div style={{
          backgroundColor: '#fff',
          padding: '30px',
          borderRadius: '15px',
          boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
          textAlign: 'center',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          <img
            src={user.profile_picture || '/default-avatar.png'}
            alt="Profile"
            style={{ width: '150px', height: '150px', borderRadius: '50%', objectFit: 'cover', marginBottom: '20px' }}
          />
          <h2 style={{ fontSize: '26px', color: '#333', marginBottom: '10px' }}>{user.full_name}</h2>
          <p style={{ fontSize: '16px', color: '#555', marginBottom: '5px' }}>Email: {user.email}</p>
          <p style={{ fontSize: '16px', color: '#555', marginBottom: '20px' }}>Facebook ID: {user.facebook_id}</p>

          <button
            onClick={handleDownload}
            style={{
              padding: '12px 25px',
              backgroundColor: '#0070f3',
              color: '#fff',
              fontWeight: 'bold',
              fontSize: '16px',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              transition: 'background-color 0.3s ease'
            }}
            onMouseOver={e => e.currentTarget.style.backgroundColor = '#005bb5'}
            onMouseOut={e => e.currentTarget.style.backgroundColor = '#0070f3'}
          >
            Download Users Excel
          </button>
        </div>
      </div>
    </div>
  );
}
