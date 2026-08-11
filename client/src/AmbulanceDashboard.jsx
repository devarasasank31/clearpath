import React, { useState, useEffect, useMemo } from "react";
import {
  GoogleMap,
  Marker,
  DirectionsRenderer,
  useLoadScript,
} from "@react-google-maps/api";

const containerStyle = {
  width: "100%",
  height: "400px",
};

function AmbulanceDashboard() {
  const [destination, setDestination] = useState("");
  const [directions, setDirections] = useState(null);
  const [location, setLocation] = useState(null);
  const [emergencyMode, setEmergencyMode] = useState(false);
  const [activeSignals, setActiveSignals] = useState([]);

  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyCDh6g4B3McZxB30YGuLQQjEiw2HfLXMNw",
    libraries: ["places"],
  });

  // 🔔 REQUEST PERMISSION (CORRECT PLACE)
  useEffect(() => {
    Notification.requestPermission().then((permission) => {
      console.log("Permission:", permission);
    });
  }, []);

  // 🔔 NOTIFICATION FUNCTION
  const testNotification = () => {
    if (Notification.permission === "granted") {
      new Notification("🚑 Ambulance Alert!", {
        body: "Help escort the ambulance!",
      });
    }
  };

  // 🚑 SEND LOCATION
  const sendLocationToServer = async (loc) => {
    try {
      await fetch("http://localhost:5000/ambulance", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(loc),
      });
    } catch (err) {
      console.log(err);
    }
  };

  // 📱 GPS
  useEffect(() => {
    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const newLoc = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };

        setLocation(newLoc);
        sendLocationToServer(newLoc);
      },
      (err) => console.log(err),
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, []);

  // 🚦 SIGNALS
  const signals = useMemo(() => {
    if (!location) return [];

    return [
      { id: 1, lat: location.lat + 0.001, lng: location.lng },
      { id: 2, lat: location.lat + 0.002, lng: location.lng },
      { id: 3, lat: location.lat - 0.001, lng: location.lng },
    ];
  }, [location]);

  const getDistance = (lat1, lng1, lat2, lng2) => {
    return Math.sqrt(
      Math.pow(lat2 - lat1, 2) + Math.pow(lng2 - lng1, 2)
    );
  };

  useEffect(() => {
    if (!location) return;

    const nearby = signals.filter((signal) => {
      const dist = getDistance(
        location.lat,
        location.lng,
        signal.lat,
        signal.lng
      );

      return dist < 0.01;
    });

    setActiveSignals(nearby);
  }, [location, signals]);

  // 🛣️ ROUTE
  const calculateRoute = async () => {
    if (!destination || !location) return;

    const service = new window.google.maps.DirectionsService();

    const result = await service.route({
      origin: location,
      destination: destination,
      travelMode: window.google.maps.TravelMode.DRIVING,
    });

    setDirections(result);
  };

  // 🚨 FIXED EMERGENCY BUTTON
  const toggleEmergency = () => {
    setEmergencyMode((prev) => {
      if (!prev) {
        testNotification(); // 🔥 trigger correctly
      }
      return !prev;
    });
  };

  if (!isLoaded || !location) {
    return <p style={{ color: "white" }}>Getting location...</p>;
  }

  return (
    <div style={styles.container}>
      <h1>🚑 Smart Ambulance System</h1>

      <input
        placeholder="Enter hospital..."
        value={destination}
        onChange={(e) => setDestination(e.target.value)}
        style={styles.input}
      />

      <button onClick={calculateRoute} style={styles.routeBtn}>
        Get Route
      </button>

      <button onClick={toggleEmergency} style={styles.emergencyBtn}>
        {emergencyMode ? "🚨 Active" : "🚑 Start Emergency"}
      </button>

      {activeSignals.length > 0 && emergencyMode && (
        <div style={styles.alertBox}>
          🚨 GIVE WAY! Ambulance approaching 🚑
        </div>
      )}

      <GoogleMap
        mapContainerStyle={containerStyle}
        center={location}
        zoom={16}
      >
        <Marker position={location} />

        {signals.map((signal) => {
          const isActive = activeSignals.some((s) => s.id === signal.id);

          return (
            <Marker
              key={signal.id}
              position={signal}
              icon={{
                url:
                  emergencyMode && isActive
                    ? "http://maps.google.com/mapfiles/ms/icons/green-dot.png"
                    : "http://maps.google.com/mapfiles/ms/icons/red-dot.png",
              }}
            />
          );
        })}

        {directions && <DirectionsRenderer directions={directions} />}
      </GoogleMap>
    </div>
  );
}

const styles = {
  container: {
    background: "#0f172a",
    color: "white",
    minHeight: "100vh",
    padding: "20px",
    textAlign: "center",
  },
  input: {
    padding: "10px",
    margin: "10px",
  },
  routeBtn: {
    padding: "10px",
    margin: "5px",
  },
  emergencyBtn: {
    padding: "10px",
    margin: "5px",
  },
  alertBox: {
    background: "red",
    padding: "10px",
    marginTop: "10px",
  },
};

export default AmbulanceDashboard;