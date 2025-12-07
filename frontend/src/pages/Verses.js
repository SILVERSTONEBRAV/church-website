import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../api';

const Verses = () => {
  const [verses, setVerses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`${API_URL}/api/verses/`)
      .then(res => {
        setVerses(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching verses:', err);
        setError('Failed to load verses. Please try again later.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading verses...</p>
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
        <h1>Daily Verses</h1>
        <p>Meditate on God's Word.</p>
      </div>

      {verses.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">No verses available</h4>
          <p className="text-muted">Check back soon for daily scripture!</p>
        </div>
      ) : (
        <div className="row">
          {verses.map(verse => (
            <div className="col-md-12 mb-3" key={verse.id}>
              <div className="card">
                <div className="card-body">
                  <p className="lead">"{verse.verse_text}"</p>
                  <p className="text-end"><strong>{verse.reference}</strong></p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Verses;
