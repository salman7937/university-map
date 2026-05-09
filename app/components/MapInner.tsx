"use client";
import { MapContainer, TileLayer, Marker, Popup, Tooltip } from 'react-leaflet';
import React, { useState, useRef, useEffect, useCallback } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import dynamic from 'next/dynamic';
import { isInsideBounds, calculateDistance } from './utils';
import { places, CATEGORIES, type Category } from '../data/locations';
import Toast, { type ToastType } from './Toast';

const RoutingControl = dynamic(() => import('./RoutingControl'), { ssr: false });
const SearchBar      = dynamic(() => import('./SearchBar'),      { ssr: false });

// ── Icons ────────────────────────────────────────────────────────
const DefaultIcon = L.icon({
  iconUrl:    '/marker-icon.png',
  shadowUrl:  '/marker-shadow.png',
  iconSize:   [25, 41],
  iconAnchor: [12, 41],
  popupAnchor:[1, -34],
});
L.Marker.prototype.options.icon = DefaultIcon;

const blueDotIcon = L.divIcon({
  className: '',
  html: `<div style="
    width:18px;height:18px;
    background:#3b82f6;
    border-radius:50%;
    border:3px solid white;
    box-shadow:0 0 0 6px rgba(59,130,246,0.3)
  "></div>`,
  iconSize:   [18, 18],
  iconAnchor: [9,  9],
});

// ── UAF Campus Boundary ──────────────────────────────────────────
const UAF_BOUNDS: [[number, number], [number, number]] = [
  [31.455, 73.105], // North-East
  [31.395, 73.045], // South-West
];

// ── Types ────────────────────────────────────────────────────────
interface ToastState { message: string; type: ToastType; }

export default function MapInner() {
  const [userLoc,        setUserLoc]        = useState<[number, number] | null>(null);
  const [destination,    setDestination]    = useState<[number, number] | null>(null);
  const [destName,       setDestName]       = useState('');
  const [activeCategory, setActiveCategory] = useState<Category | 'all'>('all');
  const [toast,          setToast]          = useState<ToastState | null>(null);
  const [loading,        setLoading]        = useState(false);
  const [distanceM,      setDistanceM]      = useState<number | null>(null);
  const watchRef = useRef<number | null>(null);

  const showToast = (message: string, type: ToastType) => setToast({ message, type });

  // ── Live distance update jab route active ho ─────────────────
  useEffect(() => {
    if (!destination) {
      if (watchRef.current !== null) {
        navigator.geolocation.clearWatch(watchRef.current);
        watchRef.current = null;
      }
      setDistanceM(null);
      return;
    }

    watchRef.current = navigator.geolocation.watchPosition(
      (pos) => {
        const loc: [number, number] = [pos.coords.latitude, pos.coords.longitude];
        setUserLoc(loc);
        const dist = calculateDistance(loc[0], loc[1], destination[0], destination[1]) * 1000;
        setDistanceM(Math.round(dist));
        if (dist < 30) {
          showToast('🎉 Mubarak! Aap manzil par pahunch gaye!', 'success');
          stopRoute();
        }
      },
      () => {},
      { enableHighAccuracy: true }
    );

    return () => {
      if (watchRef.current !== null) navigator.geolocation.clearWatch(watchRef.current);
    };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [destination]);

  const stopRoute = useCallback(() => {
    setDestination(null);
    setUserLoc(null);
    setDistanceM(null);
    setDestName('');
  }, []);

  // ── START DIRECTIONS ─────────────────────────────────────────
  const handleStartDirections = (destCoords: [number, number], name: string) => {
    if (!navigator.geolocation) {
      showToast('Aapka browser GPS support nahi karta.', 'error');
      return;
    }

    setLoading(true);
    showToast('📡 Aapki location check ho rahi hai...', 'info');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLoading(false);
        const loc: [number, number] = [pos.coords.latitude, pos.coords.longitude];

        // ── CHECK: Campus ke andar ya bahar? ──
        if (!isInsideBounds(loc, UAF_BOUNDS)) {
          showToast(
            '🛑 Aap UAF Campus se BAHAR hain! Pehle campus mein aaein, phir navigate karein.',
            'error'
          );
          return;
        }

        // ✅ Campus ke andar — markers aur route set karo
        setUserLoc(loc);
        setDestination(destCoords);
        setDestName(name);
        showToast(`✅ Route shuru! "${name}" ki taraf chalein.`, 'success');
      },
      (err) => {
        setLoading(false);
        if (err.code === 1) {
          showToast(
            '🔒 Location permission deny ki gayi. Browser mein address bar ke paas "Allow" karein.',
            'error'
          );
        } else if (err.code === 3) {
          showToast('⏱️ GPS timeout — bahar khule mein try karein.', 'warning');
        } else {
          showToast('GPS error aaya. Dobara try karein.', 'warning');
        }
      },
      { enableHighAccuracy: true, timeout: 12000, maximumAge: 0 }
    );
  };

  const filteredPlaces = activeCategory === 'all'
    ? places
    : places.filter(p => p.category === activeCategory);

  const etaMin = distanceM !== null ? Math.ceil((distanceM / 1000) / 5 * 60) : null;

  return (
    <div className="w-full h-screen relative">

      {/* ── Category Filter Bar ── */}
      <div className="absolute top-3 left-1/2 -translate-x-1/2 z-[1000] flex flex-wrap gap-1 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-2xl shadow-lg max-w-[95vw]">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-3 py-1 rounded-full text-xs font-bold transition ${activeCategory === 'all' ? 'bg-gray-800 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
        >
          🗺️ All
        </button>
        {(Object.keys(CATEGORIES) as Category[]).map(cat => (
          <button key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-3 py-1 rounded-full text-xs font-bold transition ${activeCategory === cat ? 'text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            style={activeCategory === cat ? { backgroundColor: CATEGORIES[cat].color } : {}}
          >
            {CATEGORIES[cat].emoji} {CATEGORIES[cat].label}
          </button>
        ))}
      </div>

      {/* ── Active Route Distance Bar ── */}
      {destination && (
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-[1000] bg-white/95 backdrop-blur-sm px-5 py-3 rounded-2xl shadow-xl flex items-center gap-4">
          <span className="text-2xl">🧭</span>
          <div>
            <div className="text-gray-400 text-xs">Manzil</div>
            <div className="text-gray-800 font-bold text-sm">{destName}</div>
          </div>
          <div className="border-l pl-4">
            <div className="text-gray-400 text-xs">Baqi Fasla</div>
            <div className="text-green-600 font-bold text-base">
              {distanceM !== null
                ? distanceM >= 1000 ? `${(distanceM/1000).toFixed(1)} km` : `${distanceM} m`
                : '...'}
            </div>
          </div>
          {etaMin !== null && (
            <div className="border-l pl-4">
              <div className="text-gray-400 text-xs">ETA</div>
              <div className="text-gray-700 font-semibold text-sm">~{etaMin} min</div>
            </div>
          )}
          <button
            onClick={stopRoute}
            className="ml-2 bg-red-100 hover:bg-red-200 text-red-600 px-3 py-1.5 rounded-xl text-xs font-bold transition"
          >
            ✕ Cancel
          </button>
        </div>
      )}

      {/* ── Map ── */}
      <MapContainer center={[31.430, 73.075]} zoom={16} style={{ height: '100%', width: '100%' }}>
        <TileLayer
          url="https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}"
          attribution="&copy; Esri"
        />

        <SearchBar />

        {/* User blue dot */}
        {userLoc && (
          <Marker position={userLoc} icon={blueDotIcon}>
            <Popup>📍 Aap yahan hain</Popup>
          </Marker>
        )}

        {/* Building markers */}
        {filteredPlaces.map((place, idx) => (
          <Marker key={idx} position={place.position}>
            <Tooltip permanent direction="bottom" offset={[0, 10]}
              className="font-bold text-xs bg-white border border-gray-300 text-black px-1 py-0.5 rounded shadow"
            >
              {CATEGORIES[place.category].emoji} {place.name}
            </Tooltip>
            <Popup>
              <div style={{ minWidth: 165, textAlign: 'center', padding: 4 }}>
                <div style={{ fontSize: 26 }}>{CATEGORIES[place.category].emoji}</div>
                <h3 style={{ fontWeight: 700, fontSize: 15, margin: '4px 0 2px' }}>{place.name}</h3>
                <p style={{ fontSize: 12, color: '#666', marginBottom: 8 }}>{place.desc}</p>
                <span style={{ fontSize: 10, background: CATEGORIES[place.category].color, color: '#fff', borderRadius: 9999, padding: '2px 8px', fontWeight: 600 }}>
                  {CATEGORIES[place.category].label}
                </span>

                <div style={{ marginTop: 10 }}>
                  {destination ? (
                    <button onClick={stopRoute}
                      style={{ background: '#ef4444', color: '#fff', border: 'none', borderRadius: 8, padding: '7px 16px', fontWeight: 700, fontSize: 13, cursor: 'pointer', width: '100%' }}
                    >
                      ✕ Route Cancel
                    </button>
                  ) : (
                    <button
                      onClick={() => handleStartDirections(place.position, place.name)}
                      disabled={loading}
                      style={{ background: loading ? '#93c5fd' : '#2563eb', color: '#fff', border: 'none', borderRadius: 8, padding: '7px 16px', fontWeight: 700, fontSize: 13, cursor: loading ? 'not-allowed' : 'pointer', width: '100%' }}
                    >
                      {loading ? '📡 Locating...' : '🚀 Start Directions'}
                    </button>
                  )}
                </div>
              </div>
            </Popup>
          </Marker>
        ))}

        {/* Route line */}
        {destination && userLoc && (
          <RoutingControl start={userLoc} end={destination} lineColor="#10b981" />
        )}
      </MapContainer>

      {/* Toast — key diya taake har naye message par fresh mount ho */}
      {toast && (
        <Toast
          key={toast.message}
          message={toast.message}
          type={toast.type}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
