import { useEffect, useRef } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";

interface Props {
  start: [number, number];
  end: [number, number];
  lineColor: string;
}

export default function RoutingControl({ start, end, lineColor }: Props) {
  const map = useMap();
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const routingRef = useRef<any>(null);

  useEffect(() => {
    if (!map || !start || !end) return;

    if (routingRef.current) {
      map.removeControl(routingRef.current);
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    routingRef.current = (L as any).Routing.control({
      waypoints: [L.latLng(start[0], start[1]), L.latLng(end[0], end[1])],
      lineOptions: {
        styles: [{ color: lineColor, opacity: 0.9, weight: 8 }],
        extendToWaypoints: true,
        missingRouteTolerance: 10,
      },
      addWaypoints: false,
      draggableWaypoints: false,
      fitSelectedRoutes: true,
      show: false,
      createMarker: () => null,
    }).addTo(map);

    return () => {
      if (routingRef.current) map.removeControl(routingRef.current);
    };
  }, [map, start, end, lineColor]);

  return null;
}
