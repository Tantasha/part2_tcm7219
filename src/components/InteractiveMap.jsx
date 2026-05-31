/*
  Student Name: Myobin (Tasha) Kim
  Student ID: 17978962
  File Name: InteractiveMap.jsx

  Simple Leaflet map for CabsOnline (got help from AI). This file map is interactive in the big screen - unable to see from the preview as the map area is too small.
*/

import { useState } from 'react';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
} from 'react-leaflet';

import L from 'leaflet';

import 'leaflet/dist/leaflet.css';

import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

import './InteractiveMap.css';

const defaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = defaultIcon;

export default function InteractiveMap() {
  const drivers = [
    {
      id: 1,
      name: 'Driver 1',
      position: [-36.8485, 174.7633],
      available: true,
    },
    {
      id: 2,
      name: 'Driver 2',
      position: [-36.8509, 174.7645],
      available: true,
    },
    {
      id: 3,
      name: 'Driver 3',
      position: [-36.8468, 174.7601],
      available: false,
    },
  ];

  const [pickup, setPickup] = useState(null);
  const [destination, setDestination] = useState(null);
  const [message, setMessage] = useState('');

  function choosePickup() {
    setPickup([-36.8485, 174.7633]);
    setMessage('Pickup location selected.');
  }

  function chooseDestination() {
    setDestination([-36.853, 174.765]);
    setMessage('Destination selected.');
  }

  function clearRoute() {
    setPickup(null);
    setDestination(null);
    setMessage('');
  }

  return (
    <section className="interactive-map">
      <div className="map-header">
        <h2>Interactive Cabs Map</h2>
        <p>View nearby drivers and plan a simple route</p>
      </div>

      {message && <div className="message-box">{message}</div>}

      <div className="map-layout">
        <div className="map-card">
          <MapContainer
            center={[-36.8485, 174.7633]}
            zoom={15}
            className="leaflet-map"
          >
            <TileLayer
              attribution="OpenStreetMap"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {drivers.map((driver) => (
              <Marker key={driver.id} position={driver.position}>
                <Popup>
                  {driver.name}
                  <br />
                  {driver.available ? 'Available' : 'Busy'}
                </Popup>
              </Marker>
            ))}

            {pickup && (
              <Marker position={pickup}>
                <Popup>Pickup location</Popup>
              </Marker>
            )}

            {destination && (
              <Marker position={destination}>
                <Popup>Destination</Popup>
              </Marker>
            )}

            {pickup && destination && (
              <Polyline positions={[pickup, destination]} />
            )}
          </MapContainer>
        </div>

        <aside className="map-sidebar">
          <div className="sidebar-card">
            <h3>Route Details</h3>

            <div className="route-detail">
              <label>Pickup</label>
              <p>{pickup ? 'Auckland CBD' : 'Not selected'}</p>
            </div>

            <div className="route-detail">
              <label>Destination</label>
              <p>{destination ? 'Destination selected' : 'Not selected'}</p>
            </div>
          </div>

          <div className="button-group">
            <button className="primary-button" onClick={choosePickup}>
              Choose Pickup
            </button>

            <button className="secondary-button" onClick={chooseDestination}>
              Choose Destination
            </button>

            <button className="history-button" onClick={clearRoute}>
              Clear Route
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
