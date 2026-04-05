import React, { useState, useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import api from '../api';

// Fix for default marker icon issues in Leaflet with React (Vite-compatible)
import icon from 'leaflet/dist/images/marker-icon.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    iconRetinaUrl: iconRetina,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

function ChangeView({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

const MapView = () => {
  const [locations, setLocations] = useState([]);
  const [currentUserPos, setCurrentUserPos] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const watchId = useRef(null);
  const userId = localStorage.getItem('userId');

  const fetchLocations = async () => {
    try {
      if (!userId) return;
      const res = await api.get(`/location/linked/${userId}`);
      if (Array.isArray(res.data)) {
        setLocations(res.data);
      }
      setLoading(false);
    } catch (err) {
      console.error("Location fetch error:", err);
      setError("Failed to sync family locations.");
      setLoading(false);
    }
  };

  const updateMyLocation = async (lat, lng) => {
    try {
      if (!userId) return;
      await api.post('/location/update', {
        userId: userId,
        latitude: lat,
        longitude: lng
      });
    } catch (err) {
      console.error("Location update error:", err);
    }
  };

  useEffect(() => {
    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser.");
      setLoading(false);
      return;
    }

    // Start watching position (Real GPS Logic)
    watchId.current = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setCurrentUserPos({ lat: latitude, lng: longitude });
        updateMyLocation(latitude, longitude);
      },
      (err) => {
        console.error("GPS Error:", err);
        // We don't set global error here to allow seeing others if GPS fails locally
      },
      { enableHighAccuracy: true, maximumAge: 10000, timeout: 10000 }
    );

    fetchLocations();
    const interval = setInterval(fetchLocations, 5000);

    return () => {
      if (watchId.current) navigator.geolocation.clearWatch(watchId.current);
      clearInterval(interval);
    };
  }, []);

  return (
    <div className="page-container">
      <div className="space-y-6">
        <div className="section flex flex-wrap justify-between items-end gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white uppercase tracking-tighter">Family Map</h1>
            <p className="text-slate-400 mt-1">Real-time GPS tracking for your linked family circle.</p>
          </div>
          <div className="bg-slate-900 border border-slate-800 px-4 py-2 rounded-xl shadow-sm flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${currentUserPos ? 'bg-secondary animate-pulse' : 'bg-red-500'}`}></div>
            <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest leading-none">
              {currentUserPos ? 'GPS Signal Strong' : 'Awaiting Signal'}
            </span>
          </div>
        </div>

        <div className="card h-[650px] p-0 overflow-hidden relative border-slate-800 shadow-2xl">
          {loading && (
            <div className="absolute inset-0 z-[1000] flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-sm">
              <div className="w-12 h-12 border-4 border-slate-800 border-t-secondary rounded-full animate-spin"></div>
              <p className="mt-4 text-slate-500 font-bold uppercase tracking-[0.3em] text-[10px]">Synchronizing Satellite Feed</p>
            </div>
          )}

          {error && (
            <div className="absolute top-4 left-1/2 -translate-x-1/2 z-[1001] bg-red-500/20 border border-red-500/50 text-red-500 px-6 py-3 rounded-2xl backdrop-blur-md">
              <span className="font-bold">Error:</span> {error}
            </div>
          )}

          <MapContainer 
            center={currentUserPos ? [currentUserPos.lat, currentUserPos.lng] : [11.0168, 76.9558]} 
            zoom={13} 
            style={{ height: '100%', width: '100%' }}
          >
            {currentUserPos && <ChangeView center={[currentUserPos.lat, currentUserPos.lng]} zoom={13} />}
            <TileLayer
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              attribution='&copy; OpenStreetMap contributors'
            />

            {locations.map((user, index) => (
              <Marker key={index} position={[user.latitude, user.longitude]}>
                <Popup>
                  <div className="p-2 min-w-[140px]">
                    <b className="text-slate-900 text-sm">{user.name} {user.id?.toString() === userId ? "(You)" : ""}</b>
                    <div className="text-xs text-slate-500 font-bold uppercase mt-1">
                       {user.role || (user.id?.toString() === userId ? "Parent" : "Member")}
                    </div>
                    <p className="text-[9px] text-slate-400 font-mono italic mt-2">
                       Last seen: {new Date(user.timestamp).toLocaleTimeString()}
                    </p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
};

export default MapView;
