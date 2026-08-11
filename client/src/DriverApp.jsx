import React, { useState, useEffect } from 'react';
import io from 'socket.io-client';
import './DriverApp.css';

const DriverApp = () => {
  const [driverId] = useState('DRV-' + Math.floor(Math.random() * 1000));
  const [emergencyAlerts, setEmergencyAlerts] = useState([]);
  const [dismissedAlerts, setDismissedAlerts] = useState([]);
  const [socket, setSocket] = useState(null);
  const [connectionStatus, setConnectionStatus] = useState('connecting');
  const [location, setLocation] = useState({ lat: 28.6139, lng: 77.2090 });

  // Initialize WebSocket connection
  useEffect(() => {
    const newSocket = io('http://localhost:5000', {
      reconnection: true,
      reconnectionDelay: 1000,
      reconnectionDelayMax: 5000,
      reconnectionAttempts: 5
    });

    newSocket.on('connect', () => {
      console.log('Connected to server');
      setConnectionStatus('connected');
      newSocket.emit('driver:join', driverId);
    });

    newSocket.on('disconnect', () => {
      setConnectionStatus('disconnected');
    });

    // Receive emergency alert
    newSocket.on('alert:emergency', (alert) => {
      console.log('Emergency alert received:', alert);
      // Only show if not already dismissed
      if (!dismissedAlerts.includes(alert.alertId)) {
        setEmergencyAlerts((prev) => {
          // Avoid duplicates
          if (prev.some((a) => a.alertId === alert.alertId)) return prev;
          return [alert, ...prev];
        });
        // Play notification sound (if supported)
        playNotificationSound();
      }
    });

    newSocket.on('police:notification', (data) => {
      console.log('Police notification:', data);
    });

    setSocket(newSocket);

    // Simulate location updates
    const locationInterval = setInterval(() => {
      const newLat = location.lat + (Math.random() - 0.5) * 0.0005;
      const newLng = location.lng + (Math.random() - 0.5) * 0.0005;
      setLocation({ lat: newLat, lng: newLng });

      if (newSocket.connected) {
        newSocket.emit('driver:location', {
          driverId,
          lat: newLat,
          lng: newLng
        });
      }
    }, 5000);

    return () => {
      newSocket.close();
      clearInterval(locationInterval);
    };
  }, [driverId, dismissedAlerts]);

  const playNotificationSound = () => {
    // In production, play actual notification sound
    console.log('🔔 Notification sound played');
  };

  const dismissAlert = (alertId) => {
    setDismissedAlerts((prev) => [...prev, alertId]);
    setEmergencyAlerts((prev) => prev.filter((a) => a.alertId !== alertId));

    if (socket) {
      socket.emit('alert:acknowledge', alertId);
    }
  };

  const clearAllAlerts = () => {
    emergencyAlerts.forEach((alert) => {
      dismissAlert(alert.alertId);
    });
  };

  return (
    <div className="driver-app">
      {/* Header with Status */}
      <header className="app-header">
        <h1>ClearPath - Driver Alert</h1>
        <div className={`status-indicator ${connectionStatus}`}>
          {connectionStatus === 'connected' ? '● Online' : '● Offline'}
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        {/* Emergency Alerts Section */}
        <section className="alerts-section">
          <div className="section-header">
            <h2>🚑 Emergency Alerts</h2>
            {emergencyAlerts.length > 0 && (
              <span className="alert-count">{emergencyAlerts.length} active</span>
            )}
          </div>

          {emergencyAlerts.length === 0 ? (
            <div className="empty-alerts">
              <div className="empty-icon">✓</div>
              <p>No active ambulance alerts</p>
              <small>You'll be notified when an ambulance is nearby</small>
            </div>
          ) : (
            <div className="alerts-list">
              {emergencyAlerts.map((alert) => (
                <div key={alert.alertId} className="alert-card emergency">
                  <div className="alert-header">
                    <span className="alert-icon">🚨</span>
                    <span className="alert-distance">{alert.distance} km away</span>
                  </div>
                  <div className="alert-message">
                    {alert.message}
                  </div>
                  <div className="alert-actions">
                    <button
                      className="action-btn acknowledge"
                      onClick={() => dismissAlert(alert.alertId)}
                    >
                      ✓ I've Moved
                    </button>
                    <button
                      className="action-btn close"
                      onClick={() => dismissAlert(alert.alertId)}
                    >
                      ✕
                    </button>
                  </div>
                  <div className="alert-timestamp">
                    {new Date(alert.timestamp).toLocaleTimeString()}
                  </div>
                </div>
              ))}
              {emergencyAlerts.length > 0 && (
                <button className="clear-all-btn" onClick={clearAllAlerts}>
                  Clear All Alerts
                </button>
              )}
            </div>
          )}
        </section>

        {/* Driver Instructions */}
        <section className="instructions-section">
          <h3>📋 What to Do When You See This Alert</h3>
          <div className="instruction-list">
            <div className="instruction-item">
              <span className="step-number">1</span>
              <p><strong>Move to the Left Lane</strong> - Create space for the ambulance</p>
            </div>
            <div className="instruction-item">
              <span className="step-number">2</span>
              <p><strong>Reduce Speed Gradually</strong> - Allow the ambulance to pass safely</p>
            </div>
            <div className="instruction-item">
              <span className="step-number">3</span>
              <p><strong>Watch for the Siren</strong> - Be alert for visual and audio cues</p>
            </div>
            <div className="instruction-item">
              <span className="step-number">4</span>
              <p><strong>Acknowledge</strong> - Tap the button when you've cleared the lane</p>
            </div>
          </div>
        </section>

        {/* Safety Tips */}
        <section className="safety-section">
          <h3>⚠️ Safety Tips</h3>
          <ul className="safety-list">
            <li>✓ Don't stop abruptly - may cause accidents</li>
            <li>✓ Don't change lanes suddenly into other traffic</li>
            <li>✓ Keep safe distance from other vehicles</li>
            <li>✓ Help other drivers by letting them know about the ambulance</li>
          </ul>
        </section>

        {/* Driver Info */}
        <section className="driver-info">
          <h3>Your Information</h3>
          <div className="info-box">
            <p><strong>Driver ID:</strong> {driverId}</p>
            <p><strong>Location:</strong> {location.lat.toFixed(4)}, {location.lng.toFixed(4)}</p>
            <p><strong>Alerts Received Today:</strong> {dismissedAlerts.length + emergencyAlerts.length}</p>
          </div>
        </section>
      </main>

      {/* Floating Alert Badge */}
      {emergencyAlerts.length > 0 && (
        <div className="floating-badge">
          <span className="badge-icon">🚑</span>
          <span className="badge-text">{emergencyAlerts.length} Alert{emergencyAlerts.length !== 1 ? 's' : ''}</span>
        </div>
      )}
    </div>
  );
};

export default DriverApp;
