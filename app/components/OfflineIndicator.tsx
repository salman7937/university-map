"use client";
import { useEffect, useState } from "react";

export default function OfflineIndicator() {
  const [isOnline, setIsOnline] = useState(true);
  const [showBanner, setShowBanner] = useState(false);

  useEffect(() => {
    setIsOnline(navigator.onLine);

    const goOnline  = () => { setIsOnline(true);  setShowBanner(true); setTimeout(() => setShowBanner(false), 3000); };
    const goOffline = () => { setIsOnline(false); setShowBanner(true); };

    window.addEventListener("online",  goOnline);
    window.addEventListener("offline", goOffline);
    return () => {
      window.removeEventListener("online",  goOnline);
      window.removeEventListener("offline", goOffline);
    };
  }, []);

  if (!showBanner && isOnline) return null;

  return (
    <div style={{
      position:        "fixed",
      top:             64,
      left:            "50%",
      transform:       "translateX(-50%)",
      zIndex:          9998,
      display:         "flex",
      alignItems:      "center",
      gap:             8,
      padding:         "10px 20px",
      borderRadius:    999,
      boxShadow:       "0 4px 20px rgba(0,0,0,0.2)",
      backgroundColor: isOnline ? "#16a34a" : "#b45309",
      color:           "#fff",
      fontWeight:      600,
      fontSize:        13,
      transition:      "all 0.3s",
      whiteSpace:      "nowrap",
    }}>
      <span style={{ fontSize: 16 }}>{isOnline ? "✅" : "📵"}</span>
      {isOnline
        ? "Internet wapas aa gaya — map sync ho raha hai"
        : "Offline mode — cached map tiles use ho rahe hain"}
    </div>
  );
}
