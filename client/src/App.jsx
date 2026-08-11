import React, { useState } from 'react';
import AmbulanceDashboard from './AmbulanceDashboard';
import DriverApp from './DriverApp';
import PolicePanel from './PolicePanel';
import './App.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const renderPage = () => {
    switch (currentPage) {
      case 'ambulance':
        return <AmbulanceDashboard />;
      case 'driver':
        return <DriverApp />;
      case 'police':
        return <PolicePanel />;
      default:
        return <HomePage onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="app">
      {renderPage()}
    </div>
  );
}

function HomePage({ onNavigate }) {
  return (
    <div className="home-page">
      {/* Header */}
      <header className="home-header">
        <div className="hero-section">
          <h1>🚑 ClearPath</h1>
          <p className="tagline">Smart Ambulance Escort & Traffic Alert System</p>
          <p className="subtitle">
            Creating digital emergency corridors to save lives, one alert at a time
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="home-main">
        {/* Problem Section */}
        <section className="section problem-section">
          <h2>⚠️ The Problem</h2>
          <div className="cards-grid">
            <div className="card">
              <span className="card-icon">🚗</span>
              <h3>Traffic Congestion</h3>
              <p>Ambulances get stuck in heavy traffic, losing critical minutes</p>
            </div>
            <div className="card">
              <span className="card-icon">🔇</span>
              <h3>Late Awareness</h3>
              <p>Drivers notice sirens too late or can't see the ambulance</p>
            </div>
            <div className="card">
              <span className="card-icon">🚦</span>
              <h3>Uncoordinated Response</h3>
              <p>No system to prioritize ambulance routes or control signals</p>
            </div>
            <div className="card">
              <span className="card-icon">⏰</span>
              <h3>Minutes Cost Lives</h3>
              <p>Every second counts in medical emergencies - delays are fatal</p>
            </div>
          </div>
        </section>

        {/* Solution Section */}
        <section className="section solution-section">
          <h2>💡 Our Solution</h2>
          <div className="solution-flow">
            <div className="flow-step">
              <span className="step-number">1</span>
              <h3>Ambulance Activates</h3>
              <p>Operator turns on Emergency Mode</p>
            </div>
            <div className="arrow">→</div>
            <div className="flow-step">
              <span className="step-number">2</span>
              <h3>Real-Time Tracking</h3>
              <p>GPS shared with server</p>
            </div>
            <div className="arrow">→</div>
            <div className="flow-step">
              <span className="step-number">3</span>
              <h3>Driver Alerts</h3>
              <p>Push notifications sent to nearby drivers</p>
            </div>
            <div className="arrow">→</div>
            <div className="flow-step">
              <span className="step-number">4</span>
              <h3>Signal Control</h3>
              <p>Traffic lights turn green ahead</p>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="section features-section">
          <h2>✨ Key Features</h2>
          <div className="features-grid">
            <div className="feature">
              <span className="feature-icon">📍</span>
              <h3>Real-Time Tracking</h3>
              <p>Live ambulance location visible to all stakeholders</p>
            </div>
            <div className="feature">
              <span className="feature-icon">📱</span>
              <h3>Driver Notifications</h3>
              <p>Instant push alerts to nearby drivers within 2 km radius</p>
            </div>
            <div className="feature">
              <span className="feature-icon">👮</span>
              <h3>Police Control Center</h3>
              <p>Traffic authorities manage intersections and routes</p>
            </div>
            <div className="feature">
              <span className="feature-icon">🚦</span>
              <h3>Smart Signals</h3>
              <p>Automatic traffic light control for ambulances</p>
            </div>
            <div className="feature">
              <span className="feature-icon">💬</span>
              <h3>Instructions & Tips</h3>
              <p>Drivers get real-time safety guidelines</p>
            </div>
            <div className="feature">
              <span className="feature-icon">📊</span>
              <h3>Analytics</h3>
              <p>Track response times and system efficiency</p>
            </div>
          </div>
        </section>

        {/* Dashboard Selection */}
        <section className="section dashboards-section">
          <h2>🎮 Try the Dashboards</h2>
          <p className="section-intro">
            Experience ClearPath from different perspectives. Open multiple dashboards
            to see the system in action!
          </p>

          <div className="dashboards-grid">
            {/* Ambulance Dashboard */}
            <div className="dashboard-card ambulance-card">
              <div className="dashboard-header ambulance">
                <span className="dashboard-icon">🚑</span>
                <h3>Ambulance Control</h3>
              </div>
              <p>
                Activate emergency mode, view driver alerts, and track the real-time
                ambulance response system in action.
              </p>
              <div className="dashboard-features">
                <span>✓ Emergency Mode Toggle</span>
                <span>✓ Real-time GPS</span>
                <span>✓ Driver Alerts List</span>
                <span>✓ Response Metrics</span>
              </div>
              <button
                className="dashboard-btn ambulance-btn"
                onClick={() => onNavigate('ambulance')}
              >
                Open Ambulance Dashboard →
              </button>
            </div>

            {/* Driver App */}
            <div className="dashboard-card driver-card">
              <div className="dashboard-header driver">
                <span className="dashboard-icon">🚗</span>
                <h3>Driver Alert App</h3>
              </div>
              <p>
                Receive alerts about nearby ambulances and learn the correct way to
                create an emergency corridor. Works on mobile!
              </p>
              <div className="dashboard-features">
                <span>✓ Push Notifications</span>
                <span>✓ Safety Instructions</span>
                <span>✓ Acknowledgment</span>
                <span>✓ Mobile Responsive</span>
              </div>
              <button
                className="dashboard-btn driver-btn"
                onClick={() => onNavigate('driver')}
              >
                Open Driver App →
              </button>
            </div>

            {/* Police Panel */}
            <div className="dashboard-card police-card">
              <div className="dashboard-header police">
                <span className="dashboard-icon">🚔</span>
                <h3>Police Control Center</h3>
              </div>
              <p>
                Monitor all ambulances, manage traffic signals, and coordinate the
                entire emergency response system in real-time.
              </p>
              <div className="dashboard-features">
                <span>✓ Live Tracking</span>
                <span>✓ Signal Control</span>
                <span>✓ Statistics</span>
                <span>✓ Alert Management</span>
              </div>
              <button
                className="dashboard-btn police-btn"
                onClick={() => onNavigate('police')}
              >
                Open Police Panel →
              </button>
            </div>
          </div>

          {/* Try It Now */}
          <div className="try-now-section">
            <h3>🎬 Quick Demo</h3>
            <p>Try this scenario to see ClearPath in action:</p>
            <ol className="demo-steps">
              <li>Open <strong>Ambulance Dashboard</strong> in one window</li>
              <li>Click <strong>"ACTIVATE EMERGENCY"</strong> button</li>
              <li>Open <strong>Driver App</strong> in another window</li>
              <li>Watch alerts appear in real-time!</li>
              <li>Open <strong>Police Panel</strong> to see the full picture</li>
            </ol>
          </div>
        </section>

        {/* Impact Section */}
        <section className="section impact-section">
          <h2>📊 Expected Impact</h2>
          <div className="impact-metrics">
            <div className="metric">
              <span className="metric-value">2-5 min</span>
              <span className="metric-label">Faster Response</span>
            </div>
            <div className="metric">
              <span className="metric-value">3-8</span>
              <span className="metric-label">Drivers Alerted</span>
            </div>
            <div className="metric">
              <span className="metric-value">~30%</span>
              <span className="metric-label">Congestion Reduction</span>
            </div>
            <div className="metric">
              <span className="metric-value">∞</span>
              <span className="metric-label">Lives Potentially Saved</span>
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="section tech-section">
          <h2>🛠️ Technology Stack</h2>
          <div className="tech-grid">
            <div className="tech-item">
              <strong>Backend</strong>
              <p>Node.js, Express, WebSocket, MongoDB</p>
            </div>
            <div className="tech-item">
              <strong>Frontend</strong>
              <p>React, CSS3, Socket.io Client</p>
            </div>
            <div className="tech-item">
              <strong>Real-Time</strong>
              <p>Socket.io for bidirectional communication</p>
            </div>
            <div className="tech-item">
              <strong>Deployment</strong>
              <p>Docker, AWS/GCP, Nginx</p>
            </div>
          </div>
        </section>

        {/* About */}
        <section className="section about-section">
          <h2>ℹ️ About ClearPath</h2>
          <p>
            ClearPath is a smart traffic management system designed to create digital
            emergency corridors for ambulances. By leveraging real-time location data,
            push notifications, and smart traffic signal control, ClearPath reduces
            ambulance response time in congested cities.
          </p>
          <p>
            Built with the goal of saving lives, ClearPath bridges the gap between
            ambulances, drivers, and traffic authorities - creating a coordinated
            response system that benefits everyone.
          </p>
        </section>
      </main>

      {/* Footer */}
      <footer className="home-footer">
        <p>
          🚑 <strong>ClearPath</strong> - Smart Ambulance Escort & Traffic Alert
          System
        </p>
        <p>Saving lives, one alert at a time. Built with ❤️ for emergency services.</p>
        <p style={{ fontSize: '12px', marginTop: '10px', opacity: 0.7 }}>
          © 2026 ClearPath. All rights reserved. | MVP Version 1.0
        </p>
      </footer>
    </div>
  );
}

export default App;
