import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Bible.css';

const Bible = () => {
    const [passage, setPassage] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [searchQuery, setSearchQuery] = useState('John 3:16');
    const [currentVerses, setCurrentVerses] = useState([]);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [isReading, setIsReading] = useState(false);
    const [speechRate, setSpeechRate] = useState(1);
    const [autoScroll, setAutoScroll] = useState(true);

    // Check if speech synthesis is supported
    const speechSupported = 'speechSynthesis' in window;

    // Popular passages for quick access
    const popularPassages = [
        { name: 'John 3:16', ref: 'john 3:16' },
        { name: 'Psalm 23', ref: 'psalm 23' },
        { name: 'Genesis 1', ref: 'genesis 1' },
        { name: 'Matthew 5-7 (Sermon on the Mount)', ref: 'matthew 5-7' },
        { name: 'Romans 8', ref: 'romans 8' },
        { name: '1 Corinthians 13', ref: '1 corinthians 13' },
        { name: 'Philippians 4:6-7', ref: 'philippians 4:6-7' },
        { name: 'Proverbs 3:5-6', ref: 'proverbs 3:5-6' }
    ];

    const fetchPassage = async (reference) => {
        setLoading(true);
        setError('');
        stopReading();
        try {
            const response = await axios.get(`https://bible-api.com/${encodeURIComponent(reference)}`);
            setPassage(response.data);
            if (response.data.verses && response.data.verses.length > 0) {
                setCurrentVerses(response.data.verses);
                setCurrentIndex(0);
            }
            setLoading(false);
        } catch (err) {
            console.error('Error fetching Bible passage:', err);
            setError('Could not find that passage. Please check your reference and try again.');
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPassage('John 3:16');
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    // Auto-scroll to current verse
    useEffect(() => {
        if (autoScroll && currentIndex >= 0 && currentVerses.length > 0) {
            const verseElement = document.getElementById(`verse-${currentIndex}`);
            if (verseElement) {
                verseElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }, [currentIndex, autoScroll, currentVerses]);

    const readVerse = (text, index) => {
        if (!speechSupported) {
            alert('Text-to-speech is not supported in your browser. Please try Chrome, Edge, or Safari.');
            return;
        }

        stopReading();

        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = speechRate;
        utterance.pitch = 1;
        utterance.volume = 1;

        utterance.onstart = () => {
            setIsReading(true);
            setCurrentIndex(index);
        };

        utterance.onend = () => {
            setIsReading(false);
            // Auto-advance to next verse
            if (index < currentVerses.length - 1) {
                setTimeout(() => readVerse(currentVerses[index + 1].text, index + 1), 500);
            }
        };

        utterance.onerror = () => {
            setIsReading(false);
            setError('Error reading text. Please try again.');
        };

        window.speechSynthesis.speak(utterance);
    };

    const stopReading = () => {
        if (speechSupported) {
            window.speechSynthesis.cancel();
            setIsReading(false);
        }
    };

    const readAllVerses = () => {
        if (currentVerses.length > 0) {
            readVerse(currentVerses[0].text, 0);
        }
    };

    const navigateVerse = (direction) => {
        stopReading();
        const newIndex = direction === 'next'
            ? Math.min(currentIndex + 1, currentVerses.length - 1)
            : Math.max(currentIndex - 1, 0);
        setCurrentIndex(newIndex);
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            fetchPassage(searchQuery);
        }
    };

    const handleQuickAccess = (ref) => {
        setSearchQuery(ref);
        fetchPassage(ref);
    };

    const copyPassage = () => {
        const text = passage.verses
            ? passage.verses.map(v => `${v.verse} ${v.text}`).join('\n')
            : passage.text;
        navigator.clipboard.writeText(`${passage.reference}\n\n${text}`);
        alert('Passage copied to clipboard!');
    };

    return (
        <div className="bible-container">
            <div className="bible-header">
                <div className="container">
                    <h1>📖 Read the Bible Online</h1>
                    <p>Search and read scripture from the Holy Bible</p>
                </div>
            </div>

            <div className="container my-4">
                {/* Search Form */}
                <div className="search-section">
                    <form onSubmit={handleSearch} className="bible-search-form">
                        <div className="input-group">
                            <input
                                type="text"
                                className="form-control"
                                placeholder="Enter passage (e.g., John 3:16, Psalm 23, Romans 8:28-39)"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                            <button type="submit" className="btn btn-warning" disabled={loading}>
                                {loading ? 'Searching...' : 'Search'}
                            </button>
                        </div>
                        <small className="text-muted">
                            Examples: "John 3:16", "Psalm 23", "Romans 8:28-39", "Genesis 1"
                        </small>
                    </form>
                </div>

                {/* Quick Access */}
                <div className="quick-access-section mt-4">
                    <h5>Popular Passages</h5>
                    <div className="quick-access-buttons">
                        {popularPassages.map((item, index) => (
                            <button
                                key={index}
                                className="btn btn-outline-secondary btn-sm"
                                onClick={() => handleQuickAccess(item.ref)}
                            >
                                {item.name}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Error Message */}
                {error && (
                    <div className="alert alert-danger mt-4" role="alert">
                        {error}
                    </div>
                )}

                {/* Loading State */}
                {loading && (
                    <div className="text-center my-5">
                        <div className="spinner-border text-warning" role="status">
                            <span className="visually-hidden">Loading...</span>
                        </div>
                        <p className="mt-3">Loading scripture...</p>
                    </div>
                )}

                {/* Passage Display */}
                {!loading && passage && (
                    <div className="passage-container mt-4">
                        <div className="passage-header">
                            <h2>{passage.reference}</h2>
                            <p className="text-muted">
                                Translation: {passage.translation_name || 'World English Bible'}
                            </p>
                        </div>

                        {/* Audio Controls */}
                        {speechSupported && currentVerses.length > 0 && (
                            <div className="audio-controls">
                                <div className="d-flex gap-2 flex-wrap align-items-center">
                                    <button
                                        className="btn btn-success"
                                        onClick={readAllVerses}
                                        disabled={isReading}
                                    >
                                        🔊 Read Aloud
                                    </button>
                                    <button
                                        className="btn btn-danger"
                                        onClick={stopReading}
                                        disabled={!isReading}
                                    >
                                        ⏹ Stop
                                    </button>

                                    <div className="speed-control">
                                        <label className="me-2">Speed:</label>
                                        <select
                                            className="form-select form-select-sm"
                                            value={speechRate}
                                            onChange={(e) => setSpeechRate(parseFloat(e.target.value))}
                                            style={{ width: 'auto', display: 'inline-block' }}
                                        >
                                            <option value="0.5">0.5x</option>
                                            <option value="0.75">0.75x</option>
                                            <option value="1">1x (Normal)</option>
                                            <option value="1.25">1.25x</option>
                                            <option value="1.5">1.5x</option>
                                        </select>
                                    </div>

                                    <div className="form-check">
                                        <input
                                            className="form-check-input"
                                            type="checkbox"
                                            checked={autoScroll}
                                            onChange={(e) => setAutoScroll(e.target.checked)}
                                            id="autoScrollCheck"
                                        />
                                        <label className="form-check-label" htmlFor="autoScrollCheck">
                                            Auto-scroll
                                        </label>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Verse Navigation */}
                        {currentVerses.length > 1 && (
                            <div className="verse-navigation mt-3">
                                <button
                                    className="btn btn-outline-primary btn-sm"
                                    onClick={() => navigateVerse('prev')}
                                    disabled={currentIndex === 0}
                                >
                                    ⬅ Previous Verse
                                </button>
                                <span className="mx-3">
                                    Verse {currentIndex + 1} of {currentVerses.length}
                                </span>
                                <button
                                    className="btn btn-outline-primary btn-sm"
                                    onClick={() => navigateVerse('next')}
                                    disabled={currentIndex === currentVerses.length - 1}
                                >
                                    Next Verse ➡
                                </button>
                            </div>
                        )}

                        <div className="passage-text mt-4">
                            {passage.verses && passage.verses.length > 0 ? (
                                passage.verses.map((verse, index) => (
                                    <p
                                        key={index}
                                        id={`verse-${index}`}
                                        className={`verse ${index === currentIndex ? 'current-verse' : ''} ${isReading && index === currentIndex ? 'reading' : ''}`}
                                    >
                                        <span className="verse-number">{verse.verse}</span>
                                        <span className="verse-text">{verse.text}</span>
                                        {speechSupported && (
                                            <button
                                                className="btn btn-sm btn-link verse-play-btn"
                                                onClick={() => readVerse(verse.text, index)}
                                                title="Read this verse"
                                            >
                                                🔊
                                            </button>
                                        )}
                                    </p>
                                ))
                            ) : (
                                <div dangerouslySetInnerHTML={{ __html: passage.text }} />
                            )}
                        </div>

                        {/* Share/Copy Options */}
                        <div className="passage-actions mt-4">
                            <button className="btn btn-outline-warning" onClick={copyPassage}>
                                📋 Copy Passage
                            </button>
                        </div>
                    </div>
                )}

                {/* Bible Reading Tips */}
                <div className="bible-tips mt-5">
                    <h4>Bible Reading Tips</h4>
                    <div className="row">
                        <div className="col-md-4">
                            <div className="tip-card">
                                <h6>📅 Daily Reading</h6>
                                <p>Set aside time each day to read and meditate on God's Word.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="tip-card">
                                <h6>🙏 Pray First</h6>
                                <p>Ask the Holy Spirit to illuminate the scriptures as you read.</p>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <div className="tip-card">
                                <h6>📝 Take Notes</h6>
                                <p>Write down verses that speak to you and reflect on their meaning.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Bible;
