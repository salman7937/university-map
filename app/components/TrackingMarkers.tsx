import { useMapEvents, Marker, Popup } from 'react-leaflet';
import React, { useEffect, useState } from 'react';
import L from 'leaflet';

interface Props {
  setUserLocation: (pos: [number, number]) => void;
  routeDestination: [number, number] | null;
  onRouteComplete: () => void;
}

const blueDotIcon = L.divIcon({
  className: '',
  html: '<div style="width:16px;height:16px;background:#3b82f6;border-radius:50%;border:2px solid white;box-shadow:0 0 0 4px rgba(59,130,246,0.3)"></div>',
  iconSize: [16, 16],
  iconAnchor: [8, 8],
});

export default function TrackingMarkers({ setUserLocation, routeDestination, onRouteComplete }: Props) {
  useMapEvents({});
  const [position, setPosition] = useState<[number, number] | null>(null);

  useEffect(() => {
    if (!navigator.geolocation) return;

    const watchId = navigator.geolocation.watchPosition(
      (pos) => {
        const newPos: [number, number] = [pos.coords.latitude, pos.coords.longitude];
        setPosition(newPos);
        setUserLocation(newPos);

        if (routeDestination) {
          const dist = L.latLng(newPos).distanceTo(L.latLng(routeDestination));
          if (dist < 30) onRouteComplete();
        }
      },
      (err) => console.error('GPS Error:', err),
      { enableHighAccuracy: true }
    );

    return () => navigator.geolocation.clearWatch(watchId);
  }, [setUserLocation, routeDestination, onRouteComplete]);

  if (!position) return null;

  return (
    <Marker position={position} icon={blueDotIcon}>
      <Popup>📍 Aap yahan hain</Popup>
    </Marker>
  );
}
