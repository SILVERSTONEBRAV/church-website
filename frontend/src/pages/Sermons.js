import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../api';

const Sermons = () => {
  const [sermons, setSermons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get(`${API_URL}/api/sermons/`)
      .then(res => {
        setSermons(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching sermons:', err);
        setError('Failed to load sermons. Please try again later.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading sermons...</p>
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
        <h1>Sermons</h1>
        <p>Listen to the Word of God.</p>
      </div>

      {message && <div className="alert alert-success">{message}</div>}

      {sermons.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">No sermons available</h4>
          <p className="text-muted">Check back soon for new messages!</p>
        </div>
      ) : (
        <div className="row">
          {sermons.map(sermon => (
            <div className="col-md-6 mb-4" key={sermon.id}>
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{sermon.title}</h5>
                  <p className="text-muted">{new Date(sermon.date).toLocaleDateString()}</p>
                  {sermon.text && <p>{sermon.text}</p>}
                  {sermon.audio && (
                    <audio controls className="w-100">
                      <source src={sermon.audio} type="audio/mpeg" />
                    </audio>
                  )}
                  {sermon.video && (
                    <video controls className="w-100 mt-2">
                      <source src={sermon.video} type="video/mp4" />
                    </video>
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

export default Sermons;
