import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';

import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

L.Marker.prototype.options.icon = DefaultIcon;

const Map = ({ data, onMarkerClick }) => {
  const position = [-1.2921, 36.8219];

  return (
    <MapContainer 
      center={position} 
      zoom={11} 
      className="h-full w-full rounded-lg shadow-inner"
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {data && data.features && data.features.map((feature) => (
        <Marker 
          key={feature.properties.id} 
          position={[
            feature.geometry.coordinates[1],
            feature.geometry.coordinates[0]
          ]}
          eventHandlers={{
            click: () => {
              onMarkerClick(feature.properties);
            },
          }}
        >
          <Popup className="custom-popup">
            <div className="p-1">
              <h3 className="font-bold text-blue-600">{feature.properties.species}</h3>
              <p className="text-sm">Location: {feature.properties.location}</p>
              <p className="text-sm font-bold">Count: {feature.properties.count}</p>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
};

export default Map;