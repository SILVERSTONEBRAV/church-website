import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_URL from '../api';
import './MemberDashboard.css';

const MemberDashboard = () => {
    const [activeTab, setActiveTab] = useState('overview');
    const [loading, setLoading] = useState(true);
    const [memberData, setMemberData] = useState({
        profile: null,
        donations: [],
        attendance: [],
        prayerRequests: [],
        events: []
    });
    const [profileForm, setProfileForm] = useState({ phone: '', address: '' });
    const [prayerForm, setPrayerForm] = useState({ request: '', is_anonymous: false });
    const [message, setMessage] = useState({ type: '', text: '' });
    const navigate = useNavigate();
    const token = localStorage.getItem('memberToken');
    const memberName = localStorage.getItem('memberName') || 'Member';

    const fetchMemberData = useCallback(async () => {
        if (!token) {
            navigate('/member-login');
            return;
        }

        setLoading(true);
        const config = { headers: { Authorization: `Bearer ${token}` } };

        try {
            // Fetch donations made by this member
            const donationsRes = await axios.get(`${API_URL}/api/donations/`, config);
            const memberEmail = localStorage.getItem('memberEmail');
            const myDonations = donationsRes.data.filter(d => d.donor_email === memberEmail);

            // Fetch upcoming events
            const eventsRes = await axios.get(`${API_URL}/api/events/`, config);
            const upcomingEvents = eventsRes.data.filter(e => new Date(e.date) >= new Date());

            // Fetch attendance history
            const attendanceRes = await axios.get(`${API_URL}/api/virtual-attendance/`, config);

            // Fetch prayer requests (public ones)
            const prayersRes = await axios.get(`${API_URL}/api/prayers/`, config);

            setMemberData({
                profile: { name: memberName, email: memberEmail },
                donations: myDonations,
                attendance: attendanceRes.data.slice(0, 10),
                prayerRequests: prayersRes.data.slice(0, 5),
                events: upcomingEvents.slice(0, 5)
            });
        } catch (err) {
            console.error('Error fetching member data:', err);
            if (err.response?.status === 401) {
                localStorage.removeItem('memberToken');
                navigate('/member-login');
            }
        }
        setLoading(false);
    }, [token, navigate, memberName]);

    useEffect(() => {
        fetchMemberData();
    }, [fetchMemberData]);

    const showMessage = (type, text) => {
        setMessage({ type, text });
        setTimeout(() => setMessage({ type: '', text: '' }), 4000);
    };

    const handlePrayerSubmit = async (e) => {
        e.preventDefault();
        const config = { headers: { Authorization: `Bearer ${token}` } };
        try {
            await axios.post(`${API_URL}/api/prayers/`, {
                ...prayerForm,
                name: prayerForm.is_anonymous ? '' : memberName
            }, config);
            showMessage('success', 'Prayer request submitted successfully!');
            setPrayerForm({ request: '', is_anonymous: false });
            fetchMemberData();
        } catch (err) {
            showMessage('error', 'Failed to submit prayer request.');
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('memberToken');
        localStorage.removeItem('memberName');
        localStorage.removeItem('memberEmail');
        navigate('/member-login');
    };

    const totalDonations = memberData.donations.reduce((sum, d) => sum + parseFloat(d.amount || 0), 0);

    if (loading) {
        return (
            <div className="member-dashboard">
                <div className="loading-container">
                    <div className="spinner"></div>
                    <p>Loading your dashboard...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="member-dashboard">
            {/* Toast Message */}
            {message.text && (
                <div className={`toast-message ${message.type}`}>
                    {message.type === 'success' ? '✓' : '✕'} {message.text}
                </div>
            )}

            {/* Sidebar */}
            <div className="member-sidebar">
                <div className="member-profile-section">
                    <div className="member-avatar">
                        {memberName.charAt(0).toUpperCase()}
                    </div>
                    <h4>{memberName}</h4>
                    <p>{memberData.profile?.email}</p>
                </div>

                <nav className="member-nav">
                    <button className={`nav-item ${activeTab === 'overview' ? 'active' : ''}`} onClick={() => setActiveTab('overview')}>
                        📊 Overview
                    </button>
                    <button className={`nav-item ${activeTab === 'contributions' ? 'active' : ''}`} onClick={() => setActiveTab('contributions')}>
                        💰 My Contributions
                    </button>
                    <button className={`nav-item ${activeTab === 'attendance' ? 'active' : ''}`} onClick={() => setActiveTab('attendance')}>
                        📺 Service Attendance
                    </button>
                    <button className={`nav-item ${activeTab === 'prayers' ? 'active' : ''}`} onClick={() => setActiveTab('prayers')}>
                        🙏 Prayer Requests
                    </button>
                    <button className={`nav-item ${activeTab === 'events' ? 'active' : ''}`} onClick={() => setActiveTab('events')}>
                        📅 Upcoming Events
                    </button>
                    <button className={`nav-item ${activeTab === 'profile' ? 'active' : ''}`} onClick={() => setActiveTab('profile')}>
                        👤 My Profile
                    </button>
                    <button className="nav-item logout" onClick={handleLogout}>
                        🚪 Logout
                    </button>
                </nav>
            </div>

            {/* Main Content */}
            <div className="member-content">
                {activeTab === 'overview' && (
                    <div className="dashboard-section">
                        <h2>Welcome back, {memberName.split(' ')[0]}! 👋</h2>
                        <p className="subtitle">Here's your spiritual journey at a glance</p>

                        <div className="stats-cards">
                            <div className="stat-card">
                                <div className="stat-icon">💰</div>
                                <div className="stat-info">
                                    <h3>KES {totalDonations.toLocaleString()}</h3>
                                    <p>Total Contributions</p>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon">📺</div>
                                <div className="stat-info">
                                    <h3>{memberData.attendance.length}</h3>
                                    <p>Services Attended</p>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon">🙏</div>
                                <div className="stat-info">
                                    <h3>{memberData.prayerRequests.length}</h3>
                                    <p>Prayer Requests</p>
                                </div>
                            </div>
                            <div className="stat-card">
                                <div className="stat-icon">📅</div>
                                <div className="stat-info">
                                    <h3>{memberData.events.length}</h3>
                                    <p>Upcoming Events</p>
                                </div>
                            </div>
                        </div>

                        <div className="row mt-4">
                            <div className="col-md-6">
                                <div className="info-card">
                                    <h4>Recent Contributions</h4>
                                    {memberData.donations.length === 0 ? (
                                        <p className="text-muted">No contributions yet. <a href="/give">Make your first donation</a></p>
                                    ) : (
                                        <ul className="contributions-list">
                                            {memberData.donations.slice(0, 3).map(d => (
                                                <li key={d.id}>
                                                    <span className="amount">KES {parseFloat(d.amount).toLocaleString()}</span>
                                                    <span className="method">{d.payment_method}</span>
                                                    <span className="date">{new Date(d.date).toLocaleDateString()}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="info-card">
                                    <h4>Upcoming Events</h4>
                                    {memberData.events.length === 0 ? (
                                        <p className="text-muted">No upcoming events</p>
                                    ) : (
                                        <ul className="events-list">
                                            {memberData.events.slice(0, 3).map(e => (
                                                <li key={e.id}>
                                                    <span className="title">{e.title}</span>
                                                    <span className="date">{new Date(e.date).toLocaleDateString()}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                )}

                {activeTab === 'contributions' && (
                    <div className="dashboard-section">
                        <h2>My Contributions 💰</h2>
                        <p className="subtitle">Track your giving history</p>

                        <div className="summary-card">
                            <h3>Total Given: <span className="highlight">KES {totalDonations.toLocaleString()}</span></h3>
                        </div>

                        {memberData.donations.length === 0 ? (
                            <div className="empty-state">
                                <p>You haven't made any contributions yet.</p>
                                <a href="/give" className="btn btn-primary">Make a Donation</a>
                            </div>
                        ) : (
                            <div className="table-responsive">
                                <table className="table contributions-table">
                                    <thead>
                                        <tr>
                                            <th>Date</th>
                                            <th>Amount</th>
                                            <th>Method</th>
                                            <th>Status</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {memberData.donations.map(d => (
                                            <tr key={d.id}>
                                                <td>{new Date(d.date).toLocaleDateString()}</td>
                                                <td className="amount">KES {parseFloat(d.amount).toLocaleString()}</td>
                                                <td><span className="badge bg-secondary">{d.payment_method}</span></td>
                                                <td>
                                                    <span className={`badge bg-${d.status === 'completed' ? 'success' : d.status === 'pending' ? 'warning' : 'danger'}`}>
                                                        {d.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'attendance' && (
                    <div className="dashboard-section">
                        <h2>Service Attendance 📺</h2>
                        <p className="subtitle">Your virtual attendance history</p>

                        {memberData.attendance.length === 0 ? (
                            <div className="empty-state">
                                <p>No attendance records yet.</p>
                                <a href="/stream" className="btn btn-primary">Watch a Service</a>
                            </div>
                        ) : (
                            <div className="attendance-grid">
                                {memberData.attendance.map(a => (
                                    <div className="attendance-card" key={a.id}>
                                        <div className="date">{new Date(a.joined_at).toLocaleDateString()}</div>
                                        <div className="duration">
                                            {Math.round((a.watch_duration || 0) / 60)} mins watched
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'prayers' && (
                    <div className="dashboard-section">
                        <h2>Prayer Requests 🙏</h2>
                        <p className="subtitle">Submit your prayer intentions</p>

                        <div className="prayer-form-card">
                            <h4>New Prayer Request</h4>
                            <form onSubmit={handlePrayerSubmit}>
                                <div className="form-group">
                                    <textarea
                                        className="form-control"
                                        placeholder="Share your prayer intention..."
                                        rows={4}
                                        value={prayerForm.request}
                                        onChange={(e) => setPrayerForm({ ...prayerForm, request: e.target.value })}
                                        required
                                    ></textarea>
                                </div>
                                <div className="form-check mb-3">
                                    <input
                                        type="checkbox"
                                        className="form-check-input"
                                        id="anonymous"
                                        checked={prayerForm.is_anonymous}
                                        onChange={(e) => setPrayerForm({ ...prayerForm, is_anonymous: e.target.checked })}
                                    />
                                    <label className="form-check-label" htmlFor="anonymous">Submit anonymously</label>
                                </div>
                                <button type="submit" className="btn btn-primary">Submit Prayer Request</button>
                            </form>
                        </div>

                        <h4 className="mt-4">Community Prayers</h4>
                        <div className="prayers-list">
                            {memberData.prayerRequests.map(p => (
                                <div className="prayer-card" key={p.id}>
                                    <p>{p.request}</p>
                                    <div className="prayer-meta">
                                        <span>{p.is_anonymous ? 'Anonymous' : p.name}</span>
                                        <span>{p.date_submitted ? new Date(p.date_submitted).toLocaleDateString() : ''}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {activeTab === 'events' && (
                    <div className="dashboard-section">
                        <h2>Upcoming Events 📅</h2>
                        <p className="subtitle">Don't miss out on church activities</p>

                        {memberData.events.length === 0 ? (
                            <div className="empty-state">
                                <p>No upcoming events at this time.</p>
                            </div>
                        ) : (
                            <div className="events-grid">
                                {memberData.events.map(e => (
                                    <div className="event-card" key={e.id}>
                                        <h5>{e.title}</h5>
                                        <p className="date">{new Date(e.date).toLocaleDateString()} at {new Date(e.date).toLocaleTimeString()}</p>
                                        <p className="description">{e.description?.slice(0, 100)}...</p>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}

                {activeTab === 'profile' && (
                    <div className="dashboard-section">
                        <h2>My Profile 👤</h2>
                        <p className="subtitle">Manage your account details</p>

                        <div className="profile-card">
                            <div className="profile-header">
                                <div className="profile-avatar">{memberName.charAt(0).toUpperCase()}</div>
                                <div className="profile-info">
                                    <h3>{memberName}</h3>
                                    <p>{memberData.profile?.email}</p>
                                </div>
                            </div>

                            <form className="profile-form">
                                <div className="form-group">
                                    <label>Phone Number</label>
                                    <input
                                        type="tel"
                                        className="form-control"
                                        value={profileForm.phone}
                                        onChange={(e) => setProfileForm({ ...profileForm, phone: e.target.value })}
                                        placeholder="+254 7XX XXX XXX"
                                    />
                                </div>
                                <div className="form-group">
                                    <label>Address</label>
                                    <textarea
                                        className="form-control"
                                        rows={3}
                                        value={profileForm.address}
                                        onChange={(e) => setProfileForm({ ...profileForm, address: e.target.value })}
                                        placeholder="Enter your address"
                                    ></textarea>
                                </div>
                                <button type="submit" className="btn btn-primary">Update Profile</button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MemberDashboard;
