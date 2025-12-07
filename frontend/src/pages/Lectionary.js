import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../api';

const Lectionary = () => {
  const [readings, setReadings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`${API_URL}/api/lectionary/`)
      .then(res => {
        setReadings(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching lectionary:', err);
        setError('Failed to load readings. Please try again later.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading readings...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container my-5">
        <div className="alert alert-danger">{error}</div>
      </div>
    );
  }

  return (
    <div className="container my-5">
      <div className="hero">
        <h1 className="display-4 fw-bold">Daily Readings</h1>
        <p className="lead">The Word of God for today.</p>
      </div>

      {readings.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">No readings available</h4>
          <p className="text-muted">Check back soon for daily scripture readings!</p>
        </div>
      ) : (
        <div className="row">
          {readings.map(reading => (
            <div className="col-md-12 mb-4" key={reading.id}>
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{reading.title}</h5>
                  <p className="text-muted">{new Date(reading.date).toLocaleDateString()}</p>
                  <p>{reading.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Lectionary;
