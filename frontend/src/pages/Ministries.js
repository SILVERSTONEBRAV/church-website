import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../api';

const Ministries = () => {
  const [ministries, setMinistries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`${API_URL}/api/ministries/`)
      .then(res => {
        setMinistries(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching ministries:', err);
        setError('Failed to load ministries. Please try again later.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading ministries...</p>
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
        <h1 className="display-4 fw-bold">Ministries</h1>
        <p className="lead">Grow and serve in our parish groups.</p>
      </div>

      {ministries.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">No ministries available</h4>
          <p className="text-muted">Check back soon for ministry opportunities!</p>
        </div>
      ) : (
        <div className="row">
          {ministries.map(ministry => (
            <div className="col-md-4 mb-4" key={ministry.id}>
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{ministry.name}</h5>
                  <p>{ministry.description}</p>
                  <p><strong>Leader:</strong> {ministry.leader}</p>
                  <p><strong>Meets:</strong> {ministry.meeting_time}</p>
                  <a href="mailto:info@ctkcatholic.org" className="btn btn-outline-warning">Get Involved</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Ministries;
