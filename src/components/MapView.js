// src/components/MapView.js
import React from "react";
import { GoogleMap, LoadScript, Marker } from "@react-google-maps/api";

const containerStyle = {
  width: '100%',
  height: '400px'
};

const center = { lat: 12.9716, lng: 77.5946 }; // Example coordinates

function MapView({ gates }) {
  return (
    <LoadScript googleMapsApiKey="YOUR_GOOGLE_MAPS_API_KEY">
      <GoogleMap mapContainerStyle={containerStyle} center={center} zoom={10}>
        {gates.map((gate, idx) => (
          <Marker key={idx} position={{ lat: gate.latitude, lng: gate.longitude }} />
        ))}
      </GoogleMap>
    </LoadScript>
  );
}

export default MapView;
