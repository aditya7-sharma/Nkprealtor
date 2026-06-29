'use client';

import { useEffect, useRef } from 'react';
import L from 'leaflet';

export default function Map() {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstance = useRef<L.Map | null>(null);

  useEffect(() => {
    if (!mapRef.current || mapInstance.current) return;

    const position: [number, number] = [28.4794, 77.0986];

    // Initialize Leaflet Map
    const map = L.map(mapRef.current).setView(position, 16);
    mapInstance.current = map;

    // Load OpenStreetMap tiles
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Setup marker icon URLs
    const customIcon = L.icon({
      iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
      iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
      shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
      iconSize: [25, 41],
      iconAnchor: [12, 41],
      popupAnchor: [1, -34],
      shadowSize: [41, 41],
    });

    // Place marker and popup
    L.marker(position, { icon: customIcon })
      .addTo(map)
      .bindPopup(
        `
        <div style="font-family: system-ui, sans-serif; padding: 4px; line-height: 1.4;">
          <h4 style="margin: 0 0 4px 0; font-weight: 700; color: #0f172a;">NKP Realtors LLP</h4>
          <p style="margin: 0; color: #64748b; font-size: 12px;">10 A, Paschim Marg, DLF Phase 1, Gurgaon</p>
        </div>
      `
      )
      .openPopup();

    return () => {
      if (mapInstance.current) {
        mapInstance.current.remove();
        mapInstance.current = null;
      }
    };
  }, []);

  return (
    <div
      ref={mapRef}
      style={{
        height: '450px',
        width: '100%',
        borderRadius: '16px',
        overflow: 'hidden',
        border: '1px solid var(--border-color)',
        boxShadow: 'var(--shadow-premium)',
        position: 'relative',
        zIndex: 10,
      }}
    />
  );
}
