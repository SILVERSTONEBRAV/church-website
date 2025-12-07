import React, { useState, useEffect, useMemo } from 'react';
import axios from 'axios';
import API_URL from '../api';
import './News.css';

const News = () => {
  const [news, setNews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedNews, setSelectedNews] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [timeFilter, setTimeFilter] = useState('all');
  const [sortOrder, setSortOrder] = useState('newest');

  useEffect(() => {
    axios.get(`${API_URL}/api/news/`)
      .then(res => {
        setNews(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching news:', err);
        setError('Failed to load news. Please try again later.');
        setLoading(false);
      });
  }, []);

  // Filter news based on time and search
  const filteredNews = useMemo(() => {
    let result = [...news];

    // Time filter
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    if (timeFilter === 'today') {
      result = result.filter(item => new Date(item.date) >= today);
    } else if (timeFilter === 'week') {
      const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
      result = result.filter(item => new Date(item.date) >= weekAgo);
    } else if (timeFilter === 'month') {
      const monthAgo = new Date(today.getFullYear(), today.getMonth() - 1, today.getDate());
      result = result.filter(item => new Date(item.date) >= monthAgo);
    } else if (timeFilter === 'year') {
      const yearAgo = new Date(today.getFullYear() - 1, today.getMonth(), today.getDate());
      result = result.filter(item => new Date(item.date) >= yearAgo);
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter(item =>
        item.title?.toLowerCase().includes(query) ||
        item.content?.toLowerCase().includes(query)
      );
    }

    // Sort
    result.sort((a, b) => {
      const dateA = new Date(a.date);
      const dateB = new Date(b.date);
      return sortOrder === 'newest' ? dateB - dateA : dateA - dateB;
    });

    return result;
  }, [news, timeFilter, searchQuery, sortOrder]);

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

  // Format date
  const formatDate = (dateStr) => {
    const date = new Date(dateStr);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  // Time ago
  const timeAgo = (dateStr) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now - date;
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    if (diffDays < 365) return `${Math.floor(diffDays / 30)} months ago`;
    return `${Math.floor(diffDays / 365)} years ago`;
  };

  if (loading) {
    return (
      <div className="news-page">
        <div className="container">
          <div className="loading-container">
            <div className="spinner"></div>
            <p>Loading news...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="news-page">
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
    <div className="news-page">
      {/* Hero Section */}
      <div className="news-hero">
        <div className="container">
          <h1>📰 Parish News</h1>
          <p>Stay informed with the latest updates from Christ the King Catholic Church</p>
        </div>
      </div>

      <div className="container">
        {/* Filter Bar */}
        <div className="filter-bar">
          <div className="search-box">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search news..."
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
              <option value="all">All Time</option>
              <option value="today">Today</option>
              <option value="week">This Week</option>
              <option value="month">This Month</option>
              <option value="year">This Year</option>
            </select>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="filter-select"
            >
              <option value="newest">Newest First</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>
        </div>

        {/* Results Count */}
        <div className="results-info">
          Showing {filteredNews.length} of {news.length} news items
        </div>

        {/* News Grid */}
        {filteredNews.length === 0 ? (
          <div className="empty-state">
            <span className="empty-icon">📭</span>
            <h3>No news found</h3>
            <p>Try adjusting your filters or check back later for updates.</p>
            {(searchQuery || timeFilter !== 'all') && (
              <button onClick={() => { setSearchQuery(''); setTimeFilter('all'); }}>
                Clear Filters
              </button>
            )}
          </div>
        ) : (
          <div className="news-grid">
            {filteredNews.map(item => (
              <div
                className="news-card"
                key={item.id}
                onClick={() => setSelectedNews(item)}
              >
                <div className="card-image">
                  {getImageSrc(item) ? (
                    <img src={getImageSrc(item)} alt={item.title} />
                  ) : (
                    <div className="no-image">
                      <span>📰</span>
                    </div>
                  )}
                  {getVideoSrc(item) && (
                    <div className="video-badge">🎬 Video</div>
                  )}
                </div>
                <div className="card-content">
                  <span className="card-date">{timeAgo(item.date)}</span>
                  <h3 className="card-title">{item.title}</h3>
                  <p className="card-excerpt">{truncateText(item.content, 80)}</p>
                  <span className="read-more">Read More →</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Modal */}
      {selectedNews && (
        <div className="news-modal-overlay" onClick={() => setSelectedNews(null)}>
          <div className="news-modal" onClick={(e) => e.stopPropagation()}>
            <button className="modal-close" onClick={() => setSelectedNews(null)}>✕</button>

            <div className="modal-content">
              {/* Image */}
              {getImageSrc(selectedNews) && (
                <div className="modal-image">
                  <img src={getImageSrc(selectedNews)} alt={selectedNews.title} />
                </div>
              )}

              {/* Video */}
              {getVideoSrc(selectedNews) && (
                <div className="modal-video">
                  <video controls autoPlay>
                    <source src={getVideoSrc(selectedNews)} type="video/mp4" />
                    Your browser does not support video playback.
                  </video>
                </div>
              )}

              <div className="modal-body">
                <span className="modal-date">{formatDate(selectedNews.date)}</span>
                <h2 className="modal-title">{selectedNews.title}</h2>
                <div className="modal-text">
                  {selectedNews.content?.split('\n').map((paragraph, idx) => (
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

export default News;
