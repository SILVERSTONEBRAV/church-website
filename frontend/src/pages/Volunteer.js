import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../api';

const Volunteer = () => {
  const [slots, setSlots] = useState([]);
  const [name, setName] = useState('');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get(`${API_URL}/api/volunteers/`)
      .then(res => {
        setSlots(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching volunteer slots:', err);
        setMessage({ type: 'danger', text: 'Failed to load volunteer opportunities.' });
        setLoading(false);
      });
  }, []);

  const handleSignUp = async (id) => {
    if (!name) {
      setMessage({ type: 'warning', text: 'Please enter your name before signing up.' });
      return;
    }
    try {
      await axios.patch(`${API_URL}/api/volunteers/${id}/`, { volunteer_name: name });
      setSlots(slots.map(slot => slot.id === id ? { ...slot, volunteer_name: name } : slot));
      setName('');
      setMessage({ type: 'success', text: 'Successfully signed up for volunteer slot!' });
      setTimeout(() => setMessage({ type: '', text: '' }), 5000);
    } catch (err) {
      console.error('Error signing up:', err);
      setMessage({ type: 'danger', text: 'Failed to sign up. Please try again.' });
      setTimeout(() => setMessage({ type: '', text: '' }), 5000);
    }
  };

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading volunteer opportunities...</p>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="hero">
        <h1>Volunteer Opportunities</h1>
        <p>Serve alongside fellow parishioners.</p>
      </div>

      {message.text && (
        <div className={`alert alert-${message.type}`} role="alert">
          {message.text}
        </div>
      )}

      <div className="mb-4">
        <input
          type="text"
          className="form-control"
          placeholder="Your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </div>

      {slots.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">No volunteer opportunities available</h4>
          <p className="text-muted">Check back soon for new opportunities to serve!</p>
        </div>
      ) : (
        <div className="row">
          {slots.map(slot => (
            <div className="col-md-6 mb-3" key={slot.id}>
              <div className="card">
                <div className="card-body">
                  <h5>{slot.title}</h5>
                  <p>{new Date(slot.date).toLocaleDateString()}</p>
                  <p>{slot.volunteer_name ? `Assigned: ${slot.volunteer_name}` : 'Open'}</p>
                  {!slot.volunteer_name && (
                    <button className="btn btn-outline-warning" onClick={() => handleSignUp(slot.id)}>
                      Sign Up
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Volunteer;
