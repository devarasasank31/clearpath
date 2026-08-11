const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;

// 🚑 ambulance location
let ambulanceLocation = null;

// 👥 volunteers
let volunteers = [];

// 📐 distance function
function getDistance(lat1, lng1, lat2, lng2) {
  return Math.sqrt(
    Math.pow(lat2 - lat1, 2) +
    Math.pow(lng2 - lng1, 2)
  );
}

// 👤 add volunteer
app.post("/volunteer", (req, res) => {
  volunteers.push(req.body);
  console.log("👥 Volunteers:", volunteers);

  res.json({ message: "Volunteer added" });
});

// 🚑 update ambulance + find nearby users
app.post("/ambulance", (req, res) => {
  ambulanceLocation = req.body;

  const nearby = volunteers.filter((v) => {
    const dist = getDistance(
      ambulanceLocation.lat,
      ambulanceLocation.lng,
      v.lat,
      v.lng
    );

    return dist < 0.005; // ~500m
  });

  console.log("🚑 Nearby Volunteers:", nearby);

  res.json({
    message: "Ambulance updated",
    nearbyVolunteers: nearby,
  });
});

// test route
app.get("/", (req, res) => {
  res.send("🚑 Backend running");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});