import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import API_URL from '../api';
import './SearchModal.css';

const SearchModal = ({ isOpen, onClose }) => {
    const [query, setQuery] = useState('');
    const [results, setResults] = useState({
        sermons: [],
        events: [],
        news: [],
        gallery: []
    });
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Debounced search
    const debounce = (func, wait) => {
        let timeout;
        return (...args) => {
            clearTimeout(timeout);
            timeout = setTimeout(() => func(...args), wait);
        };
    };

    const performSearch = async (searchQuery) => {
        if (!searchQuery.trim()) {
            setResults({ sermons: [], events: [], news: [], gallery: [] });
            return;
        }

        setLoading(true);
        try {
            const [sermonsRes, eventsRes, newsRes, galleryRes] = await Promise.all([
                axios.get(`${API_URL}/api/sermons/?search=${searchQuery}`).catch(() => ({ data: [] })),
                axios.get(`${API_URL}/api/events/?search=${searchQuery}`).catch(() => ({ data: [] })),
                axios.get(`${API_URL}/api/news/?search=${searchQuery}`).catch(() => ({ data: [] })),
                axios.get(`${API_URL}/api/gallery/?search=${searchQuery}`).catch(() => ({ data: [] }))
            ]);

            setResults({
                sermons: sermonsRes.data.slice(0, 5),
                events: eventsRes.data.slice(0, 5),
                news: newsRes.data.slice(0, 5),
                gallery: galleryRes.data.slice(0, 5)
            });
        } catch (err) {
            console.error('Search error:', err);
        } finally {
            setLoading(false);
        }
    };

    // eslint-disable-next-line react-hooks/exhaustive-deps
    const debouncedSearch = useCallback(debounce(performSearch, 300), []);

    useEffect(() => {
        if (query) {
            debouncedSearch(query);
        }
    }, [query, debouncedSearch]);

    // Keyboard shortcuts
    useEffect(() => {
        const handleKeyDown = (e) => {
            // Ctrl+K or Cmd+K to open
            if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
                e.preventDefault();
                if (!isOpen) {
                    // onOpen would be passed from parent
                }
            }
            // Escape to close
            if (e.key === 'Escape' && isOpen) {
                onClose();
            }
        };

        document.addEventListener('keydown', handleKeyDown);
        return () => document.removeEventListener('keydown', handleKeyDown);
    }, [isOpen, onClose]);

    const handleResultClick = (type, item) => {
        onClose();
        setQuery('');

        switch (type) {
            case 'sermons':
                navigate('/sermons');
                break;
            case 'events':
                navigate('/events');
                break;
            case 'news':
                navigate('/news');
                break;
            case 'gallery':
                navigate('/gallery');
                break;
            default:
                break;
        }
    };

    const totalResults =
        results.sermons.length +
        results.events.length +
        results.news.length +
        results.gallery.length;

    if (!isOpen) return null;

    return (
        <div className="search-modal-overlay" onClick={onClose}>
            <div className="search-modal" onClick={(e) => e.stopPropagation()}>
                <div className="search-modal-header">
                    <div className="search-input-wrapper">
                        <span className="search-icon">🔍</span>
                        <input
                            type="text"
                            className="search-input"
                            placeholder="Search sermons, events, news, gallery..."
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            autoFocus
                        />
                        {loading && <span className="search-loading">⏳</span>}
                    </div>
                    <button className="search-close" onClick={onClose}>✕</button>
                </div>

                <div className="search-results">
                    {!query && (
                        <div className="search-empty">
                            <p>💡 Start typing to search</p>
                            <p className="search-hint">Press <kbd>Ctrl</kbd> + <kbd>K</kbd> to open search anytime</p>
                        </div>
                    )}

                    {query && !loading && totalResults === 0 && (
                        <div className="search-empty">
                            <p>No results found for "{query}"</p>
                            <p className="search-hint">Try different keywords</p>
                        </div>
                    )}

                    {results.sermons.length > 0 && (
                        <div className="search-category">
                            <h6>🎤 Sermons ({results.sermons.length})</h6>
                            {results.sermons.map(item => (
                                <div key={item.id} className="search-result-item" onClick={() => handleResultClick('sermons', item)}>
                                    <div className="result-title">{item.title}</div>
                                    <div className="result-meta">
                                        {item.preacher} • {new Date(item.date).toLocaleDateString()}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {results.events.length > 0 && (
                        <div className="search-category">
                            <h6>📅 Events ({results.events.length})</h6>
                            {results.events.map(item => (
                                <div key={item.id} className="search-result-item" onClick={() => handleResultClick('events', item)}>
                                    <div className="result-title">{item.title}</div>
                                    <div className="result-meta">
                                        {new Date(item.date).toLocaleDateString()} at {item.time}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {results.news.length > 0 && (
                        <div className="search-category">
                            <h6>📰 News ({results.news.length})</h6>
                            {results.news.map(item => (
                                <div key={item.id} className="search-result-item" onClick={() => handleResultClick('news', item)}>
                                    <div className="result-title">{item.title}</div>
                                    <div className="result-meta">
                                        {new Date(item.date).toLocaleDateString()}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}

                    {results.gallery.length > 0 && (
                        <div className="search-category">
                            <h6>🖼️ Gallery ({results.gallery.length})</h6>
                            {results.gallery.map(item => (
                                <div key={item.id} className="search-result-item" onClick={() => handleResultClick('gallery', item)}>
                                    <div className="result-title">{item.title}</div>
                                    <div className="result-meta">{item.category}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="search-modal-footer">
                    <span className="search-tip">
                        <kbd>↑</kbd> <kbd>↓</kbd> to navigate • <kbd>Enter</kbd> to select • <kbd>Esc</kbd> to close
                    </span>
                </div>
            </div>
        </div>
    );
};

export default SearchModal;
