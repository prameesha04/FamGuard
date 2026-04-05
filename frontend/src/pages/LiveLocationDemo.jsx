import React, { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

// Fix for default marker icon in Leaflet + React
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

// Helper to update map center
function ChangeView({ center, zoom }) {
  const map = useMap();
  map.setView(center, zoom);
  return null;
}

const LiveLocationDemo = () => {
  // Static Coordinates from user request
  const parentPos = { lat: 11.0168, lng: 76.9558, name: 'Parent (Simulated)', status: 'Active' };
  const childPos = { lat: 11.0200, lng: 76.9600, name: 'Child (Simulated)', status: 'Moving' };

  const [simulatedData, setSimulatedData] = useState([parentPos, childPos]);
  const [statusMsg, setStatusMsg] = useState('Simulation Active - Live Tracking Stream');

  useEffect(() => {
    // Simple simulation: tiny random movement every 3 seconds
    const interval = setInterval(() => {
      setSimulatedData(prev => prev.map(p => ({
        ...p,
        lat: p.lat + (Math.random() - 0.5) * 0.0001,
        lng: p.lng + (Math.random() - 0.5) * 0.0001,
      })));
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="page-container">
      <div className="space-y-6">
        <div className="section flex flex-wrap justify-between items-end gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white">Live Demo (Simulated)</h1>
            <p className="text-slate-400 mt-1">Surgical simulation for demonstration purposes.</p>
          </div>
          <div className="bg-slate-800/80 px-4 py-2 rounded-xl border border-slate-700 shadow-sm flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
            <span className="text-sm font-bold text-secondary uppercase tracking-widest">{statusMsg}</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-4 gap-6">
          {/* Legend / Info */}
          <div className="card lg:col-span-1 space-y-4">
            <h3 className="text-xl font-bold mb-4 text-slate-200">Simulation Variables</h3>
            <div className="space-y-4">
              {simulatedData.map((d, i) => (
                <div key={i} className="p-4 bg-slate-900/40 rounded-2xl border border-slate-800/50">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-white font-bold">{d.name}</span>
                    <span className={`text-[10px] font-black uppercase ${d.status === 'Moving' ? 'text-secondary' : 'text-primary'}`}>{d.status}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-500 font-mono">
                    <div>LAT: {d.lat.toFixed(4)}</div>
                    <div>LNG: {d.lng.toFixed(4)}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map */}
          <div className="lg:col-span-3 card h-[600px] p-0 overflow-hidden relative border-slate-800 shadow-2xl">
            <MapContainer 
              center={[11.0180, 76.9580]} 
              zoom={15} 
              style={{ height: '100%', width: '100%' }}
            >
              <ChangeView center={[11.0180, 76.9580]} zoom={15} />
              <TileLayer
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                attribution='&copy; OpenStreetMap contributors'
              />
              {simulatedData.map((d, i) => (
                <Marker key={i} position={[d.lat, d.lng]}>
                  <Popup>
                    <div className="p-2 min-w-[150px]">
                      <h4 className="font-bold text-slate-900">{d.name}</h4>
                      <p className="text-xs text-slate-600 font-medium">Coordinate: {d.lat.toFixed(4)}, {d.lng.toFixed(4)}</p>
                    </div>
                  </Popup>
                </Marker>
              ))}
            </MapContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiveLocationDemo;
