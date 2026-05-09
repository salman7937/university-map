"use client";
import dynamic from 'next/dynamic';

const MapInner = dynamic(() => import('./MapInner'), {
  ssr: false,
  loading: () => (
    <div className="h-screen w-full flex items-center justify-center bg-gray-900 text-white font-bold text-xl">
      🛰️ UAF Campus Map Load Ho Raha Hai...
    </div>
  ),
});

export default function Map() {
  return <MapInner />;
}
