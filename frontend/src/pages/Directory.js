import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../api';

const Directory = () => {
  const [entries, setEntries] = useState([]);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    // Check if user is admin (has admin token)
    const token = localStorage.getItem('token');
    if (token) {
      setIsAuthenticated(true);
      fetchDirectory(token);
    } else {
      setLoading(false);
    }
  }, []);

  const fetchDirectory = async (token) => {
    try {
      const config = { headers: { Authorization: `Bearer ${token}` } };
      const res = await axios.get(`${API_URL}/api/directory/`, config);
      setEntries(res.data.filter(e => e.is_public));
      setLoading(false);
    } catch (err) {
      console.error('Error fetching directory:', err);
      setError('Failed to load directory. Please try again.');
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="container my-5">
        <div className="row justify-content-center">
          <div className="col-md-6">
            <div className="card shadow-sm">
              <div className="card-body text-center p-5">
                <h3 className="mb-3">🔒 Directory Access</h3>
                <p className="text-muted mb-4">
                  The parish directory is available to administrators only.
                </p>
                <a href="/admin-login" className="btn btn-warning">
                  Admin Login
                </a>
              </div>
            </div>
          </div>
        </div>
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
        <h1 className="display-4 fw-bold">Parish Directory</h1>
        <p className="lead">Connect with our community.</p>
      </div>

      {entries.length === 0 ? (
        <div className="text-center py-5">
          <p className="text-muted">No directory entries found.</p>
        </div>
      ) : (
        <div className="row">
          {entries.map(entry => (
            <div className="col-md-4 mb-4" key={entry.id}>
              <div className="card">
                <div className="card-body">
                  <h5 className="card-title">{entry.name}</h5>
                  {entry.email && <p>Email: {entry.email}</p>}
                  {entry.phone && <p>Phone: {entry.phone}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Directory;
