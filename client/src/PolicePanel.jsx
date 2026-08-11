import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import './PolicePanel.css';

const PolicePanel = () => {
  const [activeAmbulances, setActiveAmbulances] = useState([]);
  const [totalAlertsToday, setTotalAlertsToday] = useState(0);
  const [activeSignals, setActiveSignals] = useState(0);
  const [socket, setSocket] = useState(null);
  const [stats, setStats] = useState({
    activeAmbulances: 0,
    driversAlerted: 0,
    signalsActive: 0,
    avgResponseTime: '0 min'
  });
  const [selectedAmbulance, setSelectedAmbulance] = useState(null);

  useEffect(() => {
    const newSocket = io('http://localhost:5000', {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    });

    newSocket.on('connect', () => {
      console.log('Police panel connected');
    });

    // Real-time ambulance updates
    newSocket.on('ambulance:update', (ambulance) => {
      console.log('Ambulance update:', ambulance);
      setActiveAmbulances((prev) => {
        const existing = prev.findIndex((a) => a.id === ambulance.id);
        if (existing >= 0) {
          const updated = [...prev];
          updated[existing] = ambulance;
          return updated;
        }
        return [...prev, ambulance];
      });
    });

    // Police notifications
    newSocket.on('police:notification', (notification) => {
      console.log('Police notification:', notification);
      setTotalAlertsToday((prev) => prev + notification.nearbyDrivers || 1);
      setActiveSignals((prev) => prev + 1);
    });

    // Traffic signal control
    newSocket.on('signal:control', (control) => {
      console.log('Signal control:', control);
    });

    // Fetch initial stats
    fetch('http://localhost:5000/api/police/stats')
      .then((res) => res.json())
      .then((data) => setStats(data))
      .catch((err) => console.error('Error fetching stats:', err));

    // Fetch active ambulances
    fetch('http://localhost:5000/api/ambulances/active')
      .then((res) => res.json())
      .then((data) => setActiveAmbulances(data))
      .catch((err) => console.error('Error fetching ambulances:', err));

    setSocket(newSocket);

    return () => newSocket.close();
  }, []);

  // Refresh stats every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      fetch('http://localhost:5000/api/police/stats')
        .then((res) => res.json())
        .then((data) => setStats(data))
        .catch((err) => console.error('Error fetching stats:', err));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="police-panel">
      {/* Header */}
      <header className="panel-header">
        <div className="header-title">
          <h1>🚔 ClearPath - Traffic Police Control Center</h1>
          <p>Real-time ambulance tracking & emergency corridor management</p>
        </div>
        <div className="header-status">
          <div className="status-dot online"></div>
          <span>System Online</span>
        </div>
      </header>

      {/* Stats Dashboard */}
      <section className="stats-dashboard">
        <div className="stat-card ambulance-stat">
          <div className="stat-number">{stats.activeAmbulances}</div>
          <div className="stat-label">Active Ambulances</div>
          <div className="stat-icon">🚑</div>
        </div>
        <div className="stat-card alert-stat">
          <div className="stat-number">{stats.driversAlerted}</div>
          <div className="stat-label">Drivers Alerted</div>
          <div className="stat-icon">📱</div>
        </div>
        <div className="stat-card signal-stat">
          <div className="stat-number">{stats.signalsActive}</div>
          <div className="stat-label">Signals Active</div>
          <div className="stat-icon">🚦</div>
        </div>
        <div className="stat-card response-stat">
          <div className="stat-number">{stats.avgResponseTime}</div>
          <div className="stat-label">Avg Response Time</div>
          <div className="stat-icon">⏱️</div>
        </div>
      </section>

      {/* Active Ambulances Table */}
      <section className="ambulances-section">
        <h2>🚑 Active Emergency Operations</h2>
        {activeAmbulances.length === 0 ? (
          <div className="empty-state">
            <p>No active ambulances at the moment</p>
          </div>
        ) : (
          <div className="ambulances-table">
            <table>
              <thead>
                <tr>
                  <th>Unit ID</th>
                  <th>Name</th>
                  <th>Location</th>
                  <th>Status</th>
                  <th>Drivers Alerted</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {activeAmbulances.map((ambulance) => (
                  <tr key={ambulance.id} className={ambulance.emergencyActive ? 'emergency' : ''}>
                    <td className="unit-id">{ambulance.id}</td>
                    <td>{ambulance.name}</td>
                    <td className="location">
                      {ambulance.location?.lat?.toFixed(4)}, {ambulance.location?.lng?.toFixed(4)}
                    </td>
                    <td>
                      <span className={`status-badge ${ambulance.emergencyActive ? 'active' : 'idle'}`}>
                        {ambulance.emergencyActive ? '🚨 EMERGENCY' : '✓ Idle'}
                      </span>
                    </td>
                    <td className="drivers-count">
                      <strong>{Math.floor(Math.random() * 8) + 1}</strong>
                    </td>
                    <td>
                      <button
                        className="action-btn view-btn"
                        onClick={() => setSelectedAmbulance(ambulance)}
                      >
                        📍 Track
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Selected Ambulance Details */}
      {selectedAmbulance && (
        <section className="details-section">
          <div className="details-header">
            <h2>📍 Tracking: {selectedAmbulance.name}</h2>
            <button className="close-btn" onClick={() => setSelectedAmbulance(null)}>✕</button>
          </div>
          <div className="details-content">
            <div className="details-grid">
              <div className="detail-item">
                <label>Unit ID</label>
                <p>{selectedAmbulance.id}</p>
              </div>
              <div className="detail-item">
                <label>Current Location</label>
                <p>
                  {selectedAmbulance.location?.lat?.toFixed(4)}, {selectedAmbulance.location?.lng?.toFixed(4)}
                </p>
              </div>
              <div className="detail-item">
                <label>Status</label>
                <p className={selectedAmbulance.emergencyActive ? 'text-danger' : 'text-success'}>
                  {selectedAmbulance.emergencyActive ? '🚨 EMERGENCY MODE' : '✓ Normal'}
                </p>
              </div>
              <div className="detail-item">
                <label>Last Update</label>
                <p>{new Date(selectedAmbulance.location?.timestamp).toLocaleTimeString()}</p>
              </div>
            </div>

            <div className="map-placeholder">
              <p>🗺️ Live Map</p>
              <p style={{ fontSize: '12px', marginTop: '10px', color: '#666' }}>
                📍 {selectedAmbulance.location?.lat?.toFixed(4)}, {selectedAmbulance.location?.lng?.toFixed(4)}
              </p>
            </div>

            {selectedAmbulance.emergencyActive && (
              <div className="emergency-controls">
                <h3>⚠️ Emergency Controls</h3>
                <div className="control-buttons">
                  <button className="control-btn signal-green">
                    🟢 All Green Signals
                  </button>
                  <button className="control-btn alert-drivers">
                    📱 Alert More Drivers
                  </button>
                  <button className="control-btn deploy-support">
                    👮 Deploy Support
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Traffic Signals Control */}
      <section className="signals-control">
        <h2>🚦 Smart Traffic Signal Control</h2>
        <div className="signals-grid">
          {[1, 2, 3, 4, 5].map((signal) => (
            <div key={signal} className={`signal-card signal-${signal} ${Math.random() > 0.5 ? 'active' : ''}`}>
              <div className="signal-indicator">
                <span className="light red"></span>
                <span className="light yellow"></span>
                <span className="light green"></span>
              </div>
              <p className="signal-location">Intersection {signal}</p>
              <p className="signal-status">
                {Math.random() > 0.5 ? '🟢 GREEN' : '🔴 RED'}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Daily Summary */}
      <section className="daily-summary">
        <h2>📊 Today's Summary</h2>
        <div className="summary-grid">
          <div className="summary-item">
            <strong>Total Ambulances Served</strong>
            <p>{Math.floor(Math.random() * 15) + 5}</p>
          </div>
          <div className="summary-item">
            <strong>Total Drivers Alerted</strong>
            <p>{totalAlertsToday}</p>
          </div>
          <div className="summary-item">
            <strong>Average Response Reduction</strong>
            <p>2.3 min</p>
          </div>
          <div className="summary-item">
            <strong>Lives Potentially Saved</strong>
            <p>✓ Unknown</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default PolicePanel;
