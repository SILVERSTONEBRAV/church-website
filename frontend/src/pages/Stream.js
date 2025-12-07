import React, { useState, useEffect } from 'react';
import axios from 'axios';
import API_URL from '../api';

const Stream = () => {
  const [streams, setStreams] = useState([]);
  const [attendanceId, setAttendanceId] = useState(null);

  useEffect(() => {
    // Fetch streams
    axios.get(`${API_URL}/api/streams/`)
      .then(res => {
        setStreams(res.data);
        // If there's a live stream, track attendance
        const liveStream = res.data.find(s => s.is_live);
        if (liveStream) {
          trackAttendance(liveStream.id);
        }
      })
      .catch(err => console.error('Error fetching streams:', err));

    // Cleanup heartbeat on unmount
    return () => {
      if (window.attendanceInterval) clearInterval(window.attendanceInterval);
    };
  }, []);

  const trackAttendance = async (streamId) => {
    try {
      // Create session
      const res = await axios.post(`${API_URL}/api/virtual-attendance/`, {
        stream: streamId,
        session_id: localStorage.getItem('session_id') || Math.random().toString(36).substring(7)
      });
      setAttendanceId(res.data.id);

      // Start heartbeat (every minute)
      window.attendanceInterval = setInterval(() => {
        axios.patch(`${API_URL}/api/virtual-attendance/${res.data.id}/`, {
          watch_duration: (Date.now() - new Date(res.data.joined_at).getTime()) / 1000
        });
      }, 60000);
    } catch (err) {
      console.error('Error tracking attendance:', err);
    }
  };

  return (
    <div className="container my-5">
      <div className="hero">
        <h1 className="display-4 fw-bold">Worship Online</h1>
        <p className="lead">Join us from wherever you are.</p>
      </div>
      <div className="row">
        {streams.map(stream => (
          <div className="col-md-6 mb-4" key={stream.id}>
            <div className={`card ${stream.is_live ? 'border-danger' : ''}`}>
              <div className="card-body">
                <h5 className="card-title d-flex justify-content-between align-items-center">
                  {stream.title}
                  {stream.is_live && <span className="badge bg-danger animate-pulse">🔴 LIVE</span>}
                </h5>
                <p className="text-muted">{new Date(stream.date).toLocaleString()}</p>
                <div className="ratio ratio-16x9">
                  <iframe
                    src={stream.video_url.replace('watch?v=', 'embed/')}
                    title={stream.title}
                    allowFullScreen
                  ></iframe>
                </div>
                <p className="mt-3">{stream.description}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stream;
