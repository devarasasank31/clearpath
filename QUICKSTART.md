# 🚑 ClearPath - Complete Build Guide

## 📁 Project Structure

```
clearpath/
├── Backend (Node.js + Express + WebSocket)
│   ├── server.js                 # Main backend server with WebSocket setup
│   ├── package.json              # Backend dependencies
│   └── .env.example              # Environment variables template
│
├── Frontend (React)
│   ├── src/
│   │   ├── App.jsx              # Main app component with routing
│   │   ├── App.css              # Home page styling
│   │   ├── AmbulanceDashboard.jsx
│   │   ├── AmbulanceDashboard.css
│   │   ├── DriverApp.jsx
│   │   ├── DriverApp.css
│   │   ├── PolicePanel.jsx
│   │   ├── PolicePanel.css
│   │   ├── index.js             # React entry point
│   │   └── index.css            # Global styles
│   ├── package.json             # Frontend dependencies
│   └── public/
│       └── index.html           # HTML template
│
├── Documentation
│   ├── README.md                 # Complete project documentation
│   └── QUICKSTART.md            # This file
│
└── Configuration Files
    ├── docker-compose.yml       # Multi-container setup
    ├── Dockerfile              # Backend containerization
    └── .env.production         # Production environment
```

## 🚀 Quick Start (5 Minutes)

### Option 1: Local Development (No Docker)

#### Step 1: Clone & Setup Backend

```bash
# Create project directory
mkdir clearpath && cd clearpath

# Copy all backend files into this directory
# Files: server.js, package.json, README.md

# Install backend dependencies
npm install

# Create .env file
cat > .env << EOF
MONGODB_URI=mongodb://localhost:27017/clearpath
PORT=5000
NODE_ENV=development
EOF

# Start MongoDB (if installed locally)
mongod &

# Start the server
npm start
# Output: 🚀 ClearPath Server running on port 5000
```

#### Step 2: Setup Frontend

```bash
# In another terminal, create React app
npx create-react-app frontend
cd frontend

# Copy frontend files into src/
# Files: App.jsx, App.css, AmbulanceDashboard.jsx, etc.

# Install Socket.io client
npm install socket.io-client

# Start React app
npm start
# Opens http://localhost:3000 automatically
```

#### Step 3: Run Both

You now have:
- Backend: http://localhost:5000
- Frontend: http://localhost:3000

### Option 2: Docker Deployment (Recommended)

```bash
# 1. Clone repository
git clone <your-repo-url>
cd clearpath

# 2. Build and run with Docker Compose
docker-compose up --build

# 3. Access the app
# Frontend: http://localhost:3000
# Backend API: http://localhost:5000
# MongoDB: localhost:27017
```

---

## 📱 Testing the System

### Scenario 1: Ambulance → Driver Alert

1. **Open 3 Browser Windows:**
   - Window 1: http://localhost:3000 (Ambulance Dashboard)
   - Window 2: http://localhost:3000 (Driver App)
   - Window 3: http://localhost:3000 (Police Panel)

2. **In Ambulance Dashboard:**
   - Click **"ACTIVATE EMERGENCY"** button
   - Watch location update in real-time

3. **In Driver App:**
   - You'll receive **🚨 Emergency Alert**
   - Alert shows distance from ambulance (0.5 km away)
   - Click **"I've Moved"** to acknowledge

4. **In Police Panel:**
   - Watch **Active Ambulances** count increase
   - See **Drivers Alerted** counter update
   - Monitor **Signals Active**

### Scenario 2: Multiple Ambulances

1. Open 2 Ambulance Dashboards
2. Activate emergency on both
3. Watch all 3 control panels track both ambulances
4. See how drivers get alerts for multiple ambulances

---

## 🔌 API Endpoints (REST)

### Ambulance Routes

```bash
# Register a new ambulance
curl -X POST http://localhost:5000/api/ambulances/register \
  -H "Content-Type: application/json" \
  -d '{"id":"AMB-001","name":"Unit 1","driverId":"DRV-001"}'

# Get all active ambulances
curl http://localhost:5000/api/ambulances/active
```

### Driver Routes

```bash
# Register a driver
curl -X POST http://localhost:5000/api/drivers/register \
  -H "Content-Type: application/json" \
  -d '{"id":"DRV-001","name":"John","email":"john@email.com","phone":"9876543210"}'

# Get alerts for a driver
curl http://localhost:5000/api/alerts/DRV-001

# Dismiss an alert
curl -X POST http://localhost:5000/api/alerts/alert-123/dismiss
```

### Police Routes

```bash
# Get dashboard statistics
curl http://localhost:5000/api/police/stats
```

---

## 📊 WebSocket Events

### Client to Server

```javascript
// Connect ambulance
socket.emit('ambulance:join', 'AMB-001');

// Send ambulance location (every 2 seconds)
socket.emit('ambulance:location', {
  ambulanceId: 'AMB-001',
  lat: 28.6139,
  lng: 77.2090,
  emergencyActive: true
});

// Connect driver
socket.emit('driver:join', 'DRV-001');

// Send driver location
socket.emit('driver:location', {
  driverId: 'DRV-001',
  lat: 28.6139,
  lng: 77.2090
});

// Acknowledge alert
socket.emit('alert:acknowledge', 'alert-123');
```

### Server to Client

```javascript
// Receive emergency alert
socket.on('alert:emergency', (alert) => {
  console.log(alert);
  // { alertId, message, distance, timestamp }
});

// Receive police notification
socket.on('police:notification', (notification) => {
  console.log(notification);
  // { ambulanceId, location, message, nearbyDrivers }
});

// Traffic signal control
socket.on('signal:control', (control) => {
  console.log(control);
  // { action: 'GREEN', ambulanceId, priority }
});

// Ambulance update (for dashboard)
socket.on('ambulance:update', (ambulance) => {
  console.log(ambulance);
  // Updated ambulance data
});
```

---

## 🔧 Configuration

### Environment Variables (.env)

```bash
# Backend
MONGODB_URI=mongodb://localhost:27017/clearpath
PORT=5000
NODE_ENV=development
CORS_ORIGIN=http://localhost:3000

# (Optional) Production
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/clearpath
JWT_SECRET=your_secret_key
GOOGLE_MAPS_API_KEY=your_api_key
FCM_SERVER_KEY=your_fcm_key
```

### React Environment (.env for frontend)

```bash
REACT_APP_SERVER_URL=http://localhost:5000
```

---

## 📦 Deployment Options

### Option 1: Heroku

```bash
# Install Heroku CLI
brew install heroku/brew/heroku

# Login
heroku login

# Create app
heroku create clearpath-app

# Add MongoDB Atlas
heroku addons:create mongolab:sandbox

# Deploy
git push heroku main

# View logs
heroku logs --tail
```

### Option 2: AWS EC2

```bash
# SSH into instance
ssh -i key.pem ubuntu@instance.amazonaws.com

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
sudo apt-get install -y nodejs

# Clone and setup
git clone <your-repo-url>
cd clearpath
npm install

# Install PM2 for process management
npm install -g pm2

# Start app
pm2 start server.js

# Start frontend build
cd frontend && npm run build
# Serve with Node.js or Nginx
```

### Option 3: Docker

```bash
# Build backend image
docker build -t clearpath-backend .

# Build frontend image
cd frontend
docker build -t clearpath-frontend .

# Run with Docker Compose
docker-compose up -d
```

---

## 🐛 Troubleshooting

### Backend Issues

**Problem:** `Port 5000 already in use`
```bash
# Kill existing process on port 5000
lsof -ti:5000 | xargs kill -9

# Or use different port
PORT=5001 npm start
```

**Problem:** `MongoDB connection failed`
```bash
# Check if MongoDB is running
mongod --version

# Start MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI in .env
```

### Frontend Issues

**Problem:** `localhost:5000 connection refused`
```bash
# Check if backend is running
curl http://localhost:5000/api/police/stats

# If not, start backend in another terminal
npm start  # in backend directory
```

**Problem:** CORS error in browser console
```bash
# Update CORS in server.js
const io = socketIo(server, {
  cors: {
    origin: "http://localhost:3000",
    methods: ["GET", "POST"]
  }
});
```

### Common Errors

| Error | Solution |
|-------|----------|
| `MongooseError: Cannot connect to MongoDB` | Start MongoDB or update MONGODB_URI |
| `EADDRINUSE: address already in use` | Kill process on port or use different port |
| `Socket connection refused` | Ensure backend server is running |
| `CORS error` | Check CORS configuration in server.js |
| `Cannot find module 'socket.io'` | Run `npm install socket.io` |

---

## 📈 Performance Tuning

### Backend Optimizations

```javascript
// 1. Add Redis for caching
const redis = require('redis');
const client = redis.createClient();

// 2. Implement database indexing
db.ambulances.createIndex({ "location.lat": 1, "location.lng": 1 });

// 3. Use compression middleware
const compression = require('compression');
app.use(compression());

// 4. Add rate limiting
const rateLimit = require('express-rate-limit');
const limiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.use(limiter);
```

### Frontend Optimizations

```bash
# 1. Build for production
npm run build

# 2. Enable GZIP compression in Nginx
gzip on;
gzip_types text/plain text/css application/json;

# 3. Use lazy loading for components
const AmbulanceDashboard = React.lazy(() => import('./AmbulanceDashboard'));

# 4. Optimize images and assets
```

---

## 🧪 Testing

### Unit Tests (Backend)

```bash
npm install --save-dev jest

# Create test file: server.test.js
npm test
```

### Integration Tests

```bash
# Test API endpoints
curl -X POST http://localhost:5000/api/ambulances/register \
  -d '{"id":"AMB-TEST","name":"Test","driverId":"DRV-TEST"}' \
  -H "Content-Type: application/json"
```

### Load Testing

```bash
# Install k6
brew install k6

# Create load test: load-test.js
k6 run load-test.js
```

---

## 📚 Learning Resources

- [Node.js Documentation](https://nodejs.org/docs/)
- [Express.js Guide](https://expressjs.com/)
- [Socket.io Tutorial](https://socket.io/docs/)
- [React Documentation](https://react.dev/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [Docker Guide](https://docs.docker.com/)

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit changes: `git commit -m 'Add amazing feature'`
4. Push to branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📞 Support

- **Issues**: GitHub Issues
- **Email**: support@clearpath.in
- **Documentation**: See README.md

---

## 📄 License

MIT License - see LICENSE file for details

---

## 🎉 Next Steps

1. ✅ Set up the project locally
2. ✅ Test all three dashboards
3. ✅ Review the code and architecture
4. ✅ Customize for your city/needs
5. ✅ Deploy to cloud
6. ✅ Integrate with real traffic systems
7. ✅ Launch and save lives!

---

**Made with ❤️ to save lives**

*Last Updated: April 2026*
