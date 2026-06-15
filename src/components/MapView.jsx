import React, { useEffect, useRef } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix default marker icon issue in Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
});

export default function MapView({ latitude, longitude, name, address }) {
  const lat = parseFloat(latitude);
  const lng = parseFloat(longitude);

  if (!lat || !lng || isNaN(lat) || isNaN(lng)) {
    return (
      <div style={{
        height: 350, borderRadius: 'var(--radius-xl)',
        background: 'var(--clr-gray-100)',
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
        color: 'var(--clr-gray-400)',
      }}>
        <div style={{ fontSize: '2rem', marginBottom: 'var(--space-2)' }}>🗺️</div>
        <div style={{ fontWeight: 600 }}>Map not available</div>
        <div style={{ fontSize: 'var(--font-size-sm)' }}>No location coordinates provided</div>
      </div>
    );
  }

  return (
    <MapContainer
      center={[lat, lng]}
      zoom={15}
      style={{ height: 350, borderRadius: 'var(--radius-xl)' }}
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <Marker position={[lat, lng]}>
        <Popup>
          <strong>{name}</strong><br />
          {address}
        </Popup>
      </Marker>
    </MapContainer>
  );
}
