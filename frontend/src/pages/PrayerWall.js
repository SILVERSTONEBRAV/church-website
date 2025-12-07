import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../api';
import './PrayerWall.css';

const PrayerWall = () => {
    const [prayers, setPrayers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filter, setFilter] = useState('all');
    const [showForm, setShowForm] = useState(false);
    const [newPrayer, setNewPrayer] = useState({
        title: '',
        content: '',
        author_name: '',
        is_anonymous: false
    });

    const token = localStorage.getItem('token');

    useEffect(() => {
        fetchPrayers();
    }, [filter]);

    const fetchPrayers = async () => {
        try {
            const url = filter === 'all'
                ? `${API_URL}/api/prayer-wall/wall/`
                : `${API_URL}/api/prayer-wall/wall/?status=${filter}`;

            const res = await axios.get(url);
            setPrayers(res.data);
            setLoading(false);
        } catch (err) {
            console.error('Error fetching prayers:', err);
            setError('Failed to load prayers');
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const config = token ? { headers: { Authorization: `Bearer ${token}` } } : {};
            await axios.post(`${API_URL}/api/prayer-wall/wall/`, newPrayer, config);

            setNewPrayer({ title: '', content: '', author_name: '', is_anonymous: false });
            setShowForm(false);
            fetchPrayers();
            alert('Prayer request submitted successfully!');
        } catch (err) {
            console.error('Error submitting prayer:', err);
            alert('Failed to submit prayer. Please try again.');
        }
    };

    const handleSupport = async (prayerId, supportType) => {
        if (!token) {
            alert('Please login to support prayers');
            return;
        }

        try {
            const config = { headers: { Authorization: `Bearer ${token}` } };
            await axios.post(
                `${API_URL}/api/prayer-wall/wall/${prayerId}/add_support/`,
                { support_type: supportType },
                config
            );
            fetchPrayers();
        } catch (err) {
            console.error('Error adding support:', err);
            alert(err.response?.data?.message || 'Failed to add support');
        }
    };

    if (loading) {
        return (
            <div className="container my-5 text-center">
                <div className="spinner-border text-warning" role="status">
                    <span className="visually-hidden">Loading...</span>
                </div>
                <p className="mt-3">Loading prayer wall...</p>
            </div>
        );
    }

    return (
        <div className="prayer-wall-container">
            <div className="prayer-wall-header">
                <div className="container">
                    <h1>🙏 Prayer Wall</h1>
                    <p>Share your prayer requests and support one another</p>
                    <button
                        className="btn btn-light btn-lg mt-3"
                        onClick={() => setShowForm(!showForm)}
                    >
                        ➕ Submit Prayer Request
                    </button>
                </div>
            </div>

            <div className="container my-4">
                {/* Prayer Submission Form */}
                {showForm && (
                    <div className="prayer-form-card mb-4">
                        <h4>Submit Your Prayer Request</h4>
                        <form onSubmit={handleSubmit}>
                            <div className="mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Prayer Title"
                                    value={newPrayer.title}
                                    onChange={(e) => setNewPrayer({ ...newPrayer, title: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <textarea
                                    className="form-control"
                                    rows="4"
                                    placeholder="Share your prayer request..."
                                    value={newPrayer.content}
                                    onChange={(e) => setNewPrayer({ ...newPrayer, content: e.target.value })}
                                    required
                                />
                            </div>
                            <div className="mb-3">
                                <input
                                    type="text"
                                    className="form-control"
                                    placeholder="Your Name (optional if anonymous)"
                                    value={newPrayer.author_name}
                                    onChange={(e) => setNewPrayer({ ...newPrayer, author_name: e.target.value })}
                                />
                            </div>
                            <div className="mb-3 form-check">
                                <input
                                    type="checkbox"
                                    className="form-check-input"
                                    checked={newPrayer.is_anonymous}
                                    onChange={(e) => setNewPrayer({ ...newPrayer, is_anonymous: e.target.checked })}
                                    id="anonymousCheck"
                                />
                                <label className="form-check-label" htmlFor="anonymousCheck">
                                    Post anonymously
                                </label>
                            </div>
                            <div className="d-flex gap-2">
                                <button type="submit" className="btn btn-warning">Submit Prayer</button>
                                <button
                                    type="button"
                                    className="btn btn-outline-secondary"
                                    onClick={() => setShowForm(false)}
                                >
                                    Cancel
                                </button>
                            </div>
                        </form>
                    </div>
                )}

                {/* Filter Tabs */}
                <div className="filter-tabs mb-4">
                    <button
                        className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
                        onClick={() => setFilter('all')}
                    >
                        All Prayers
                    </button>
                    <button
                        className={`filter-btn ${filter === 'ongoing' ? 'active' : ''}`}
                        onClick={() => setFilter('ongoing')}
                    >
                        Ongoing
                    </button>
                    <button
                        className={`filter-btn ${filter === 'answered' ? 'active' : ''}`}
                        onClick={() => setFilter('answered')}
                    >
                        Answered 🎉
                    </button>
                </div>

                {/* Error Message */}
                {error && <div className="alert alert-danger">{error}</div>}

                {/* Prayer Cards Grid */}
                {prayers.length === 0 ? (
                    <div className="text-center py-5">
                        <h4 className="text-muted">No prayers yet</h4>
                        <p className="text-muted">Be the first to share a prayer request!</p>
                    </div>
                ) : (
                    <div className="prayer-grid">
                        {prayers.map(prayer => (
                            <div key={prayer.id} className={`prayer-card ${prayer.status}`}>
                                <div className="prayer-card-header">
                                    <h5>{prayer.title}</h5>
                                    {prayer.status === 'answered' && (
                                        <span className="answered-badge">✅ Answered</span>
                                    )}
                                </div>

                                <div className="prayer-card-body">
                                    <p>{prayer.content}</p>

                                    {prayer.testimony && (
                                        <div className="testimony-box">
                                            <strong>Testimony:</strong>
                                            <p>{prayer.testimony}</p>
                                        </div>
                                    )}
                                </div>

                                <div className="prayer-card-footer">
                                    <div className="prayer-meta">
                                        <span className="author">By: {prayer.display_name}</span>
                                        <span className="date">
                                            {new Date(prayer.created_at).toLocaleDateString()}
                                        </span>
                                    </div>

                                    <div className="prayer-actions">
                                        <button
                                            className="support-btn praying"
                                            onClick={() => handleSupport(prayer.id, 'praying')}
                                            disabled={!token}
                                            title={token ? "I'm praying for this" : "Login to support"}
                                        >
                                            🙏 {prayer.praying_count}
                                        </button>
                                        <button
                                            className="support-btn amen"
                                            onClick={() => handleSupport(prayer.id, 'amen')}
                                            disabled={!token}
                                            title={token ? "Say Amen" : "Login to support"}
                                        >
                                            🙌 {prayer.amen_count}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default PrayerWall;
