'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [facebookId, setFacebookId] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://127.0.0.1:8000/api/users/login/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ facebook_id: facebookId })
      });

      const data = await res.json();

      if (res.ok) {
        setMessage(`Welcome, ${data.full_name}!`);
        router.push(`/dashboard?facebook_id=${data.facebook_id}`);
      } else {
        setMessage(`User not found. Please register as a new user.`);
      }
    } catch (err) {
      setMessage(`Network error: ${err.message}`);
    }
  };

  const goToRegister = () => {
    router.push('/register'); // redirect to registration page
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: '#f0f2f5',
      fontFamily: 'Arial, sans-serif'
    }}>
      <div style={{
        backgroundColor: '#fff',
        padding: '40px',
        borderRadius: '12px',
        boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
        width: '350px',
        textAlign: 'center'
      }}>
        <h1 style={{ fontSize: '28px', marginBottom: '30px', color: '#333' }}>Login</h1>
        
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Facebook ID"
            value={facebookId}
            onChange={(e) => setFacebookId(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '20px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              fontSize: '14px'
            }}
          />

          <button
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              backgroundColor: '#1877f2',
              color: '#fff',
              fontWeight: 'bold',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              fontSize: '16px',
              marginBottom: '15px'
            }}
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="white" viewBox="0 0 24 24">
              <path d="M22.675 0h-21.35C.593 0 0 .593 0 1.325v21.351C0 23.407.593 24 1.325 24H12.82v-9.294H9.692v-3.622h3.127V8.413c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.464.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12V24h6.116c.73 0 1.324-.593 1.324-1.324V1.325C24 .593 23.407 0 22.675 0z"/>
            </svg>
            Sign in with Facebook
          </button>
        </form>

        <p style={{ margin: '10px 0', color: 'gray' }}>OR</p>

        <button
          onClick={goToRegister}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#34a853',
            color: '#fff',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Register as New User
        </button>

        {message && (
          <p style={{ marginTop: '20px', color: message.startsWith('Error') || message.startsWith('User') ? 'red' : 'green' }}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
