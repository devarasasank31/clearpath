# 🚑 ClearPath - Smart Ambulance Escort & Traffic Alert System

> *A real-time digital emergency corridor system that alerts nearby drivers, traffic police, and infrastructure to create faster ambulance routes and save lives.*

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [System Architecture](#system-architecture)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Installation](#installation)
- [Usage](#usage)
- [API Documentation](#api-documentation)
- [Deployment](#deployment)
- [Future Enhancements](#future-enhancements)
- [Contributing](#contributing)

## 🎯 Project Overview

ClearPath is a real-time traffic management system designed to help ambulances navigate through congested city traffic faster by:

1. **Real-time Location Tracking** - Ambulances broadcast their location via GPS
2. **Driver Notifications** - Nearby drivers receive push alerts on their phones
3. **Traffic Police Integration** - Control centers get notified to manage intersections
4. **Smart Signal Control** - Traffic signals automatically turn green for ambulances
5. **Crowd-Assisted Clearing** - Drivers can help clear traffic in emergency corridors

**Expected Impact:**
- ⏱️ Reduce ambulance response time by 2-5 minutes
- 📱 Alert 3-8 drivers within 2 km radius
- 🚦 Control traffic signals ahead of the ambulance
- 💚 Improve survival rates in critical medical emergencies

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────┐
│                  Real-Time Server                        │
│              (Node.js + Express + WebSocket)             │
├─────────────────────────────────────────────────────────┤
│                                                           │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │
│  │  Ambulance   │  │ Driver Phone │  │Traffic Police│   │
│  │  Dashboard   │◄─┤   Alert App  │──┤Control Panel │   │
│  └──────────────┘  └──────────────┘  └──────────────┘   │
│        │                   │                    │        │
│        └───────────────────┼────────────────────┘        │
│                            │                             │
│                  Location & Alert Engine                 │
│              (Geolocation + Radius Detection)            │
│                            │                             │
│        ┌───────────────────┼────────────────────┐        │
│        ▼                   ▼                    ▼        │
│   ┌─────────────────────────────────────────────────┐   │
│   │          Database (MongoDB)                     │   │
│   │  • Ambulance Locations                          │   │
│   │  • Driver Information                           │   │
│   │  • Alert History                               │   │
│   │  • Traffic Signal Logs                         │   │
│   └─────────────────────────────────────────────────┘   │
│                                                           │
└─────────────────────────────────────────────────────────┘
```

**Real-time Communication Flow:**

1. Ambulance activates Emergency Mode
2. GPS location sent to server every 2 seconds
3. Server calculates nearby drivers within 1-2 km radius
4. Push alerts sent to drivers via Socket.io
5. Traffic police receive notification
6. Traffic signals are automatically changed to GREEN
7. Drivers acknowledge by tapping alert button

---

## ✨ Features

### 🚑 Ambulance Dashboard
- ✅ Activate/Deactivate Emergency Mode
- ✅ Real-time GPS tracking (simulated)
- ✅ View nearby drivers being alerted
- ✅ Track alert confirmation status
- ✅ Set destination and route

### 📱 Driver Mobile App
- ✅ Receive push notifications about nearby ambulances
- ✅ Distance and direction to ambulance
- ✅ Instructions for creating emergency corridor
- ✅ Acknowledge alert with single tap
- ✅ Dismiss alerts
- ✅ Safety tips and guidelines

### 👮 Traffic Police Control Center
- ✅ Real-time ambulance tracking dashboard
- ✅ View all active emergency operations
- ✅ Manual traffic signal control
- ✅ Manage intersections and routes
- ✅ Daily statistics and analytics
- ✅ Alert history logs

### 🔔 Smart Notifications
- ✅ Socket.io real-time push notifications
- ✅ SMS/Email fallback (optional)
- ✅ Alert sound and vibration
- ✅ Persistent notifications

### 🚦 Traffic Signal Integration
- ✅ Automatic GREEN signal for ambulances
- ✅ Smart intersection management
- ✅ Priority-based routing
- ✅ Manual override capability

---

## 🛠️ Tech Stack

### Backend
- **Node.js** - Server runtime
- **Express.js** - Web framework
- **Socket.io** - Real-time bidirectional communication
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB

### Frontend
- **React** - UI library
- **Socket.io Client** - Real-time client
- **CSS3** - Styling (mobile-responsive)
- **Google Maps API** - (Optional) Mapping integration

### DevOps & Deployment
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **AWS/GCP** - Cloud hosting
- **Nginx** - Reverse proxy

---

## 📦 Installation

### Prerequisites
- Node.js >= 14.0.0
- MongoDB >= 4.0
- Git
- npm or yarn

### Backend Setup

```bash
# 1. Clone the repository
git clone https://github.com/yourusername/clearpath.git
cd clearpath

# 2. Install backend dependencies
npm install

# 3. Create environment file
cp .env.example .env

# 4. Configure .env file
MONGODB_URI=mongodb://localhost:27017/clearpath
PORT=5000
NODE_ENV=development

# 5. Start MongoDB
mongod

# 6. Run the server
npm start
# Server runs on http://localhost:5000
```

### Frontend Setup

```bash
# 1. Navigate to frontend directory
cd frontend

# 2. Copy frontend package.json
cp ../frontend-package.json package.json

# 3. Install dependencies
npm install

# 4. Create .env file
REACT_APP_SERVER_URL=http://localhost:5000

# 5. Start development server
npm start
# App runs on http://localhost:3000
```

### Running Both Concurrently

```bash
# From root directory, install concurrently
npm install -g concurrently

# Run both backend and frontend
concurrently "npm start" "cd frontend && npm start"
```

---

## 🚀 Usage

### Starting the Application

```bash
# Terminal 1: Start Backend Server
npm start

# Terminal 2: Start Frontend
cd frontend && npm start
```

### Accessing the Dashboards

1. **Ambulance Dashboard** - http://localhost:3000/ambulance
2. **Driver App** - http://localhost:3000/driver
3. **Police Control Panel** - http://localhost:3000/police

### Simulating Emergency Scenario

1. Open Ambulance Dashboard
2. Enter destination (e.g., "City General Hospital")
3. Click "ACTIVATE EMERGENCY" button
4. Open Driver App in another window
5. You'll receive alerts from the simulated ambulance
6. Click "I've Moved" to acknowledge

---

## 📡 API Documentation

### REST Endpoints

#### Ambulance Registration
```bash
POST /api/ambulances/register
Content-Type: application/json

{
  "id": "AMB-001",
  "name": "City General Hospital - Unit 1",
  "driverId": "DRV-MAIN-001"
}

Response: { "success": true, "ambulanceId": "AMB-001" }
```

#### Get Active Ambulances
```bash
GET /api/ambulances/active

Response: [
  {
    "id": "AMB-001",
    "name": "Unit 1",
    "emergencyActive": true,
    "location": { "lat": 28.6139, "lng": 77.2090 }
  }
]
```

#### Get Alerts for Driver
```bash
GET /api/alerts/:driverId

Response: [
  {
    "id": "alert-123",
    "ambulanceId": "AMB-001",
    "distance": "0.5 km",
    "message": "Ambulance approaching",
    "isActive": true
  }
]
```

#### Dismiss Alert
```bash
POST /api/alerts/:alertId/dismiss

Response: { "success": true }
```

#### Police Dashboard Stats
```bash
GET /api/police/stats

Response: {
  "activeAmbulances": 2,
  "driversAlerted": 15,
  "signalsActive": 4,
  "avgResponseTime": "2.3 min"
}
```

### WebSocket Events

#### From Ambulance
```javascript
// Ambulance joins
socket.emit('ambulance:join', 'AMB-001');

// Send location update
socket.emit('ambulance:location', {
  ambulanceId: 'AMB-001',
  lat: 28.6139,
  lng: 77.2090,
  emergencyActive: true
});
```

#### From Driver
```javascript
// Driver joins
socket.emit('driver:join', 'DRV-001');

// Send location
socket.emit('driver:location', {
  driverId: 'DRV-001',
  lat: 28.6139,
  lng: 77.2090
});

// Acknowledge alert
socket.emit('alert:acknowledge', 'alert-123');
```

#### Server Broadcasts
```javascript
// Emergency alert to drivers
socket.on('alert:emergency', (alert) => {
  console.log(alert); // Alert object
});

// Police notification
socket.on('police:notification', (notification) => {
  console.log(notification); // Ambulance details
});

// Traffic signal control
socket.on('signal:control', (control) => {
  console.log(control); // Signal action
});
```

---

## 🐳 Docker Deployment

### Build Docker Images

```bash
# Build backend image
docker build -t clearpath-backend .

# Build frontend image
cd frontend
docker build -t clearpath-frontend .
```

### Docker Compose

```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### docker-compose.yml

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:5
    ports:
      - "27017:27017"
    environment:
      MONGO_INITDB_DATABASE: clearpath
    volumes:
      - mongodb_data:/data/db

  backend:
    build: .
    ports:
      - "5000:5000"
    environment:
      MONGODB_URI: mongodb://mongodb:27017/clearpath
      NODE_ENV: production
    depends_on:
      - mongodb
    restart: unless-stopped

  frontend:
    build: ./frontend
    ports:
      - "3000:3000"
    environment:
      REACT_APP_SERVER_URL: http://backend:5000
    depends_on:
      - backend
    restart: unless-stopped

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - frontend
      - backend

volumes:
  mongodb_data:
```

---

## 🚀 Production Deployment

### AWS EC2 Deployment

```bash
# 1. Launch EC2 instance (Ubuntu 20.04 LTS)
# 2. SSH into instance
ssh -i key.pem ubuntu@ec2-instance.amazonaws.com

# 3. Install Node.js and MongoDB
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs mongodb

# 4. Clone repository and install dependencies
git clone https://github.com/yourusername/clearpath.git
cd clearpath
npm install
cd frontend && npm install && cd ..

# 5. Build frontend
cd frontend && npm run build && cd ..

# 6. Start server
npm start
```

### Environment Variables for Production

```bash
# .env.production
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/clearpath
PORT=5000
NODE_ENV=production
CORS_ORIGIN=https://yourdomain.com
JWT_SECRET=your_secret_key
GOOGLE_MAPS_API_KEY=your_api_key
FCM_SERVER_KEY=your_fcm_key  # For push notifications
```

---

## 📊 Database Schema

### Ambulance Collection
```javascript
{
  _id: ObjectId,
  id: String,           // Unique ID like "AMB-001"
  name: String,         // "City General Hospital - Unit 1"
  driverId: String,
  emergencyActive: Boolean,
  location: {
    lat: Number,
    lng: Number,
    timestamp: Date
  },
  route: {
    destination: String,
    estimatedTime: Number
  },
  createdAt: Date
}
```

### Driver Collection
```javascript
{
  _id: ObjectId,
  id: String,           // Unique ID like "DRV-001"
  name: String,
  email: String,
  phone: String,
  deviceToken: String,  // For push notifications
  location: {
    lat: Number,
    lng: Number
  },
  createdAt: Date
}
```

### Alert Collection
```javascript
{
  _id: ObjectId,
  id: String,
  ambulanceId: String,
  driverId: String,
  distance: Number,
  message: String,
  timestamp: Date,
  isActive: Boolean,
  acknowledgedAt: Date
}
```

---

## 🔮 Future Enhancements

### Phase 2 - Mobile Apps
- [ ] Native iOS app (Swift)
- [ ] Native Android app (Kotlin)
- [ ] Push notifications via FCM
- [ ] Background location tracking
- [ ] Offline mode support

### Phase 3 - Smart City Integration
- [ ] Google Maps integration for real routes
- [ ] Traffic light API integration (SCATS, SCOOT)
- [ ] Government ambulance registry sync
- [ ] Insurance company data integration

### Phase 4 - Advanced Features
- [ ] Machine learning for optimal route prediction
- [ ] Predictive ambulance dispatch
- [ ] Crowd-sourced traffic data
- [ ] Weather and road condition integration
- [ ] Multi-language support (Hindi, Tamil, Telugu, etc.)

### Phase 5 - Analytics & Reporting
- [ ] Real-time analytics dashboard
- [ ] Emergency response metrics
- [ ] Driver compliance tracking
- [ ] Hospital bed availability integration
- [ ] Public health insights

---

## 🛡️ Security Considerations

### Current Implementation (MVP)
⚠️ This is a proof-of-concept. For production:

1. **Authentication**
   - Implement JWT authentication
   - Role-based access control (RBAC)
   - OAuth 2.0 for third-party apps

2. **Data Security**
   - Use HTTPS/TLS encryption
   - Encrypt sensitive data in database
   - Implement rate limiting
   - Add request validation

3. **Privacy**
   - GDPR/privacy law compliance
   - Driver location data encryption
   - Consent management
   - Data retention policies

4. **Testing**
   - Implement unit tests
   - Integration tests
   - Load testing (k6, JMeter)
   - Security audits

---

## 📈 Performance Optimization

### Current Optimizations
- In-memory caching for active ambulances
- WebSocket for real-time communication (vs polling)
- Location update throttling (2s intervals)

### Recommended Improvements
1. Implement Redis for session management
2. Add CDN for static assets
3. Database indexing on location fields
4. Message queuing (RabbitMQ/Kafka)
5. Microservices architecture

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Coding Standards
- ESLint for JavaScript
- Prettier for code formatting
- Jest for testing
- Follow REST API conventions

---

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

---

## 🙏 Acknowledgments

- Emergency services across India for inspiration
- WebSocket technology by Socket.io
- Open-source community

---

## 📞 Support & Contact

- **Email**: support@clearpath.in
- **Twitter**: @ClearPathApp
- **Website**: www.clearpath.in
- **Issues**: GitHub Issues

---

## 🎬 Demo

**Video Demo**: [YouTube Link - Coming Soon]

**Live Demo**: [Deployed Link - Coming Soon]

---

**Made with ❤️ to save lives and reduce traffic congestion**

*Last Updated: April 2026*
