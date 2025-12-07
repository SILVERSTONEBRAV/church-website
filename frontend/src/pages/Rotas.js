import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../api';

const Rotas = () => {
  const [rotas, setRotas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`${API_URL}/api/rotas/`)
      .then(res => {
        setRotas(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching rotas:', err);
        setError('Failed to load rotas. Please try again later.');
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading rotas...</p>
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
        <h1>Service Rotas</h1>
        <p>See who's serving this week.</p>
      </div>

      {rotas.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">No rotas scheduled</h4>
          <p className="text-muted">Check back soon for service schedules!</p>
        </div>
      ) : (
        <div className="row">
          {rotas.map(rota => (
            <div className="col-md-6 mb-3" key={rota.id}>
              <div className="card">
                <div className="card-body">
                  <h5>{rota.title}</h5>
                  <p>{new Date(rota.date).toLocaleDateString()}</p>
                  <p>{rota.details}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Rotas;
