import { useEffect } from 'react';
import { MapContainer, TileLayer, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Centro do Brasil - visão multiregional Energisa (AC, MT, MS, MG, PA, PB, PR, RJ, RO, SP, SE, TO)
export const MAP_CENTER: [number, number] = [-14.235, -51.925];
export const MAP_DEFAULT_ZOOM = 4;

export function MapController({ center, zoom = 10 }: { center: [number, number]; zoom?: number }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center, zoom);
  }, [map, center, zoom]);
  return null;
}

export function createMarkerIcon(color: string, size = 26) {
  return L.divIcon({
    className: 'custom-marker',
    html: `<div style="width:${size}px;height:${size}px;background:${color};border:2px solid #fff;border-radius:50%;box-shadow:0 2px 6px rgba(0,0,0,0.25)"></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2]
  });
}

type MapBaseProps = {
  center?: [number, number];
  zoom?: number;
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
};

export function MapaBase({ center = MAP_CENTER, zoom = MAP_DEFAULT_ZOOM, children, className = '', style }: MapBaseProps) {
  return (
    <MapContainer center={center} zoom={zoom} className={`w-full h-full ${className}`} style={{ background: '#e2e8f0', ...style }}>
      <MapController center={center} zoom={zoom} />
      <TileLayer attribution='&copy; OSM' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {children}
    </MapContainer>
  );
}
