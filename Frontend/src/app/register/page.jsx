'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [facebookId, setFacebookId] = useState('');
  const [profilePicture, setProfilePicture] = useState('');
  const [message, setMessage] = useState('');
  const router = useRouter();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://127.0.0.1:8000/api/users/register/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email,
          facebook_id: facebookId,
          profile_picture: profilePicture
        })
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(`User registered successfully: ${data.full_name}`);
        setFullName('');
        setEmail('');
        setFacebookId('');
        setProfilePicture('');
      } else {
        setMessage(`Error: ${data.error}`);
      }
    } catch (error) {
      setMessage(`Network error: ${error.message}`);
    }
  };

  const goToLogin = () => {
    router.push('/login'); // redirect to login page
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
        <h1 style={{ fontSize: '28px', marginBottom: '30px', color: '#333' }}>Register</h1>

        <form onSubmit={handleRegister}>
          <input
            type="text"
            placeholder="Full Name"
            value={fullName}
            onChange={e => setFullName(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '15px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              fontSize: '14px'
            }}
          />
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '15px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              fontSize: '14px'
            }}
          />
          <input
            type="text"
            placeholder="Facebook ID"
            value={facebookId}
            onChange={e => setFacebookId(e.target.value)}
            required
            style={{
              width: '100%',
              padding: '12px',
              marginBottom: '15px',
              borderRadius: '8px',
              border: '1px solid #ccc',
              fontSize: '14px'
            }}
          />
          <input
            type="text"
            placeholder="Profile Picture URL"
            value={profilePicture}
            onChange={e => setProfilePicture(e.target.value)}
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
              backgroundColor: '#34a853',
              color: '#fff',
              fontWeight: 'bold',
              border: 'none',
              borderRadius: '8px',
              cursor: 'pointer',
              fontSize: '16px',
              marginBottom: '15px'
            }}
          >
            Register
          </button>
        </form>

        <p style={{ margin: '10px 0', color: 'gray' }}>Already have an account?</p>

        <button
          onClick={goToLogin}
          style={{
            width: '100%',
            padding: '12px',
            backgroundColor: '#1877f2',
            color: '#fff',
            fontWeight: 'bold',
            border: 'none',
            borderRadius: '8px',
            cursor: 'pointer',
            fontSize: '16px'
          }}
        >
          Back to Login
        </button>

        {message && (
          <p style={{ marginTop: '20px', color: message.startsWith('Error') ? 'red' : 'green' }}>
            {message}
          </p>
        )}
      </div>
    </div>
  );
}
