import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../api';

const Prayer = () => {
  const [prayers, setPrayers] = useState([]);
  const [newPrayer, setNewPrayer] = useState({ request: '', name: '', is_anonymous: false });
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    axios.get(`${API_URL}/api/prayers/`)
      .then(res => setPrayers(res.data.filter(p => p.is_approved)))
      .catch(err => console.error('Error fetching prayers:', err));
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_URL}/api/prayers/`, newPrayer);
      setNewPrayer({ request: '', name: '', is_anonymous: false });
      setMessage({ type: 'success', text: 'Prayer request submitted for approval.' });
      setTimeout(() => setMessage({ type: '', text: '' }), 5000);
    } catch (err) {
      console.error('Error submitting prayer:', err);
      setMessage({ type: 'danger', text: 'Failed to submit prayer. Please try again.' });
      setTimeout(() => setMessage({ type: '', text: '' }), 5000);
    }
  };

  return (
    <div className="container my-5">
      <div className="hero">
        <h1>Prayer Requests</h1>
        <p>Submit your prayer requests and join us in prayer.</p>
      </div>

      {message.text && (
        <div className={`alert alert-${message.type}`} role="alert">
          {message.text}
        </div>
      )}

      <div className="row">
        <div className="col-md-6 mb-4">
          <h3>Submit a Request</h3>
          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <textarea className="form-control" placeholder="Your prayer request" value={newPrayer.request} onChange={(e) => setNewPrayer({ ...newPrayer, request: e.target.value })} required />
            </div>
            <div className="mb-3">
              <input type="text" className="form-control" placeholder="Your name (optional if anonymous)" value={newPrayer.name} onChange={(e) => setNewPrayer({ ...newPrayer, name: e.target.value })} />
            </div>
            <div className="mb-3 form-check">
              <input type="checkbox" className="form-check-input" checked={newPrayer.is_anonymous} onChange={(e) => setNewPrayer({ ...newPrayer, is_anonymous: e.target.checked })} />
              <label className="form-check-label">Submit anonymously</label>
            </div>
            <button type="submit" className="btn btn-outline-warning">Send Prayer</button>
          </form>
        </div>
        <div className="col-md-6">
          <h3>Parish Prayers</h3>
          {prayers.map(prayer => (
            <div className="card mb-3" key={prayer.id}>
              <div className="card-body">
                <p>{prayer.request}</p>
                <small>{prayer.is_anonymous ? 'Anonymous' : prayer.name} - {new Date(prayer.date_submitted).toLocaleDateString()}</small>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Prayer;
