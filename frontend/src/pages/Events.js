import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import API_URL from '../api';
import './Events.css';

const Events = () => {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState('upcoming');
  const [sortOrder, setSortOrder] = useState('soonest');

  useEffect(() => {
    axios.get(`${API_URL}/api/events/`)
      .then(response => {
        setEvents(response.data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching events:', error);
        setError('Failed to load events. Please try again later.');
        setLoading(false);
      });
  }, []);

  // Filter and sort events
  const filteredEvents = useMemo(() => {
    let result = [...events];
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    // Time filter
    if (timeFilter === 'upcoming') {
      result = result.filter(item => new Date(item.date) >= today);
    } else if (timeFilter === 'past') {
      result = result.filter(item => new Date(item.date) < today);
    } else if (timeFilter === 'week') {
      const weekFromNow = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);
      result = result.filter(item => {
        const date = new Date(item.date);
        return date >= today && date <= weekFromNow;
      });
    } else if (timeFilter === 'month') {
      const monthFromNow = new Date(today.getFullYear(), today.getMonth() + 1, today.getDate());
      result = result.filter(item => {
        const date = new Date(item.date);
        return date >= today && date <= monthFromNow;
      });
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(item =>
        item.title?.toLowerCase().includes(query) ||
        item.description?.toLowerCase().includes(query)
      );
    }

    // Sort
    result.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return sortOrder === 'soonest' ? dateA - dateB : dateB - dateA;
    });

    return result;
  }, [events, timeFilter, searchQuery, sortOrder]);

  // Get image source
  const getImageSrc = (item) => {
    if (item.image) return item.image;
    if (item.image_url) return item.image_url;
    return null;
  };

  // Get video source
  const getVideoSrc = (item) => {
    if (item.video) return item.video;
    if (item.video_url) return item.video_url;
    return null;
  };

  // Truncate text
  const truncateText = (text, maxLength = 100) => {
    if (!text) return '';
    return text.length > maxLength ? text.substring(0, maxLength) + '...' : text;
  };

  // Format date and time
  const formatDateTime = (dateStr) => {
    const date = new Date(dateStr);
    return {
      date: date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' }),
      time: date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit' }),
      full: date.toLocaleString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
        hour: 'numeric',
        minute: '2-digit'
      })
    };
  };

  // Get relative time description
  const getTimeStatus = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const tomorrow = new Date(today.getTime() + 24 * 60 * 60 * 1000);
    const eventDate = new Date(date.getFullYear(), date.getMonth(), date.getDate());

    if (eventDate < today) return { label: 'Past', className: 'past' };
    if (eventDate.getTime() === today.getTime()) return { label: 'Today', className: 'today' };
    if (eventDate.getTime() === tomorrow.getTime()) return { label: 'Tomorrow', className: 'tomorrow' };

    const diffDays = Math.ceil((eventDate - today) / (1000 * 60 * 60 * 24));
    if (diffDays <= 7) return { label: `In ${diffDays} days`, className: 'soon' };

    return { label: formatDateTime(dateStr).date, className: 'upcoming' };
  };

  if (loading) {
    return (
      <div className="events-page">
        <div className="container">
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading events...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="events-page">
        <div className="container">
          <div className="error-container">
            <span className="error-icon">⚠️</span>
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>Try Again</button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="events-page">
      {/* Hero Section */}
      <div className="events-hero">
        <div className="container">
          <h1>📅 Our Gatherings</h1>
          <p>Join us in worship, fellowship, and community</p>
        </div>
      </div>

      <div className="container">
        {/* Filter Bar */}
        <div className="filter-bar">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="clear-btn" onClick={() => setSearchQuery('')}>✕</button>
            )}
          </div>

          <div className="filter-group">
            <select
              value={timeFilter}
              onChange={(e) => setTimeFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Events</option>
              <option value="upcoming">Upcoming</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="past">Past Events</option>
            </select>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="filter-select"
            >
              <option value="soonest">Soonest First</option>
              <option value="latest">Latest First</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          Showing {filteredEvents.length} of {events.length} events
        </div>

        {/* Events Grid */}
        {filteredEvents.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📅</span>
            <h3>No events found</h3>
            <p>Try adjusting your filters or check back later for new events.</p>
            {(searchQuery || timeFilter !== 'upcoming') && (
              <button onClick={() => { setSearchQuery(''); setTimeFilter('upcoming'); }}>
                Show Upcoming Events
              </button>
            )}
          </div>
        ) : (
          <div className="events-grid">
            {filteredEvents.map(event => {
              const timeStatus = getTimeStatus(event.date);
              const dateInfo = formatDateTime(event.date);

              return (
                <div
                  className="event-card"
                  key={event.id}
                  onClick={() => setSelectedEvent(event)}
                >
                  <div className="card-image">
                    {getImageSrc(event) ? (
                      <img src={getImageSrc(event)} alt={event.title} />
                    ) : (
                      <div className="no-image">
                        <span>📅</span>
                      </div>
                    )}
                    <div className={`time-badge ${timeStatus.className}`}>
                      {timeStatus.label}
                    </div>
                    {getVideoSrc(event) && (
                      <div className="video-badge">🎬 Video</div>
                    )}
                  </div>
                  <div className="card-content">
                    <div className="event-datetime">
                      <span className="event-date">{dateInfo.date}</span>
                      <span className="event-time">@ {dateInfo.time}</span>
                    </div>
                    <h3 className="card-title">{event.title}</h3>
                    <p className="card-excerpt">{truncateText(event.description, 80)}</p>
                    <span className="view-details">View Details →</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedEvent && (
        <div className="event-modal-overlay" onClick={() => setSelectedEvent(null)}>
          <div className="event-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedEvent(null)}>✕</button>

            <div className="modal-content">
              {/* Image */}
              {getImageSrc(selectedEvent) && (
                <div className="modal-image">
                  <img src={getImageSrc(selectedEvent)} alt={selectedEvent.title} />
                </div>
              )}

              {/* Video */}
              {getVideoSrc(selectedEvent) && (
                <div className="modal-video">
                  <video controls autoPlay>
                    <source src={getVideoSrc(selectedEvent)} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                </div>
              )}

              <div className="modal-body">
                <div className={`modal-time-badge ${getTimeStatus(selectedEvent.date).className}`}>
                  {getTimeStatus(selectedEvent.date).label}
                </div>
                <h2 className="modal-title">{selectedEvent.title}</h2>
                <div className="modal-datetime">
                  <span className="datetime-icon">📅</span>
                  <span>{formatDateTime(selectedEvent.date).full}</span>
                </div>
                <div className="modal-text">
                  {selectedEvent.description?.split('\n').map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
