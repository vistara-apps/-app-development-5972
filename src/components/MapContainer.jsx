import React, { useRef } from 'react';
import { MapContainer as LeafletMap, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import RestroomCard from './RestroomCard';
import { useRestroomStore } from '../stores/restroomStore';

// Fix for default markers
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

// Custom marker icons
const createRestroomIcon = (rating) => {
  const color = rating >= 4 ? '#10b981' : rating >= 3 ? '#f59e0b' : '#ef4444';
  return L.divIcon({
    html: `<div style="background-color: ${color}; width: 24px; height: 24px; border-radius: 50%; border: 2px solid white; display: flex; align-items: center; justify-content: center; font-size: 12px; color: white; font-weight: bold; box-shadow: 0 2px 4px rgba(0,0,0,0.2);">${rating.toFixed(1)}</div>`,
    className: 'custom-marker',
    iconSize: [24, 24],
    iconAnchor: [12, 12],
  });
};

const userIcon = L.divIcon({
  html: '<div style="background-color: #3b82f6; width: 16px; height: 16px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>',
  className: 'user-marker',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

const MapContainer = ({ userLocation, onRestroomClick }) => {
  const mapRef = useRef();
  const { restrooms } = useRestroomStore();

  return (
    <div className="h-full w-full">
      <LeafletMap
        center={[userLocation.lat, userLocation.lng]}
        zoom={15}
        className="h-full w-full"
        ref={mapRef}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        
        {/* User location marker */}
        <Marker position={[userLocation.lat, userLocation.lng]} icon={userIcon}>
          <Popup>
            <div className="text-center">
              <p className="font-medium">Your Location</p>
            </div>
          </Popup>
        </Marker>

        {/* Restroom markers */}
        {restrooms.map((restroom) => (
          <Marker 
            key={restroom.restroomId}
            position={[restroom.latitude, restroom.longitude]}
            icon={createRestroomIcon(restroom.averageRating)}
          >
            <Popup>
              <div className="w-64">
                <RestroomCard 
                  restroom={restroom} 
                  variant="compact"
                  onClick={() => onRestroomClick(restroom)}
                />
              </div>
            </Popup>
          </Marker>
        ))}
      </LeafletMap>
    </div>
  );
};

export default MapContainer;