import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../api';

const Gallery = () => {
  const [items, setItems] = useState([]);
  const [filter, setFilter] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    axios.get(`${API_URL}/api/gallery/`)
      .then(res => {
        setItems(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching gallery:', err);
        setError('Failed to load gallery. Please try again later.');
        setLoading(false);
      });
  }, []);

  const filteredItems = filter ? items.filter(item => item.category === filter) : items;
  const categories = [...new Set(items.map(item => item.category))];

  if (loading) {
    return (
      <div className="container my-5 text-center">
        <div className="spinner-border text-warning" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">Loading gallery...</p>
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
        <h1>Parish Gallery</h1>
        <p>Moments from our community life.</p>
      </div>

      {categories.length > 0 && (
        <div className="mb-4">
          <select
            className="form-select"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
        </div>
      )}

      {filteredItems.length === 0 ? (
        <div className="text-center py-5">
          <h4 className="text-muted">No gallery items found</h4>
          <p className="text-muted">
            {filter ? 'Try selecting a different category.' : 'Check back soon for new photos and videos!'}
          </p>
        </div>
      ) : (
        <div className="row">
          {filteredItems.map(item => (
            <div className="col-md-4 mb-4" key={item.id}>
              <div className="card">
                {item.image && <img src={item.image} className="card-img-top" alt={item.title} />}
                <div className="card-body">
                  <h5 className="card-title">{item.title}</h5>
                  {item.description && <p className="card-text">{item.description}</p>}
                  {item.category && <span className="badge bg-warning text-dark">{item.category}</span>}
                  {item.video && (
                    <video controls className="w-100 mt-2">
                      <source src={item.video} type="video/mp4" />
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

export default Gallery;
