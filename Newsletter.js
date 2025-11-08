// Newsletter.js
import React, { useState } from 'react';
import axios from 'axios';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState(null); // success or error messages
  const [loading, setLoading] = useState(false);

  const subscribe = async () => {
    setStatus(null);
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setStatus({ type: 'error', text: 'Enter a valid email' });
      return;
    }
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5001/api/subscribe', { email });
      setStatus({ type: 'success', text: 'Email sent — check your inbox (or spam).' });
      setEmail('');
    } catch (err) {
      console.error(err);
      setStatus({ type: 'error', text: err?.response?.data?.error || 'Server error' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div style={{fontSize: '12px', color: '#666', marginBottom: '6px', textAlign:'center'}}>Enter your email</div>
      <div className="input-row">
        <input
          type="email"
          placeholder="Enter your email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />
        <button onClick={subscribe} disabled={loading}>{loading ? 'Sending...' : 'Subscribe'}</button>
      </div>

      {status && (
        <div style={{ marginTop: 10, color: status.type === 'success' ? 'green' : 'red', fontSize: 13 }}>
          {status.text}
        </div>
      )}
    </div>
  );
}
