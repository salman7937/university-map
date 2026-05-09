import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-control-geocoder";
import { useEffect, useRef } from "react";

export default function GeocoderControl() {
  const map = useMap();
  const addedRef = useRef(false);

  useEffect(() => {
    if (addedRef.current) return;
    addedRef.current = true;

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    (L.Control as any).geocoder({
      placeholder: "Building search karein...",
      defaultMarkGeocode: false,
      collapsed: true,
    })
      .on('markgeocode', function (e: { geocode: { center: L.LatLng } }) {
        map.flyTo(e.geocode.center, 18);
      })
      .addTo(map);
  }, [map]);

  return null;
}
