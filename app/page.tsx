"use client";
import dynamic from 'next/dynamic';
import OfflineIndicator from './components/OfflineIndicator';

const Map = dynamic(() => import('./components/Map'), {
  ssr: false,
  loading: () => (
    <div className="flex justify-center items-center h-screen bg-gray-900 text-white font-bold text-xl">
      🛰️ Loading UAF Campus Map...
    </div>
  ),
});

export default function Home() {
  return (
    <div className="w-screen h-screen">
      <OfflineIndicator />
      <Map />
    </div>
  );
}
