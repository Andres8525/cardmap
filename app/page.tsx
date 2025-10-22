'use client';

import React, { useEffect, useRef, useState } from 'react';

// Declarar tipos globales para Leaflet
declare global {
  interface Window {
    L: any;
  }
}

export default function RunningTracker() {
  const mapRef = useRef<HTMLDivElement>(null);
  const [map, setMap] = useState<any>(null);

  useEffect(() => {
    // Cargar Leaflet CSS
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.css';
    document.head.appendChild(link);

    // Cargar Leaflet JS
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.js';
    script.async = true;
    
    script.onload = () => {
      if (mapRef.current && !map && typeof window !== 'undefined' && window.L) {
        const L = window.L;
        
        // Inicializar mapa
        const newMap = L.map(mapRef.current, {
          zoomControl: false,
          attributionControl: false
        }).setView([1.2136, 77.2811], 15);

        // Añadir capa de OpenStreetMap
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          maxZoom: 19,
        }).addTo(newMap);

        // Ruta de ejemplo
        const route = [
          [1.2136, 77.2811],
          [1.2146, 77.2821],
          [1.2156, 77.2831],
          [1.2166, 77.2841],
          [1.2176, 77.2851],
          [1.2186, 77.2861],
          [1.2186, 77.2881],
          [1.2186, 77.2901],
          [1.2186, 77.2921],
        ];

        // Dibujar ruta
        const polyline = L.polyline(route, {
          color: '#FFA500',
          weight: 5,
          opacity: 0.8,
          lineJoin: 'round'
        }).addTo(newMap);

        // Marcador de inicio
        const startIcon = L.divIcon({
          className: 'custom-marker',
          html: '<div style="background: #FFA500; width: 12px; height: 12px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>',
          iconSize: [18, 18],
          iconAnchor: [9, 9]
        });

        // Marcador de fin
        const endIcon = L.divIcon({
          className: 'custom-marker',
          html: '<div style="background: #FFA500; width: 24px; height: 24px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"><svg width="16" height="16" viewBox="0 0 24 24" fill="white"><path d="M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z"/></svg></div>',
          iconSize: [24, 24],
          iconAnchor: [12, 12]
        });

        L.marker(route[0], { icon: startIcon }).addTo(newMap);
        L.marker(route[route.length - 1], { icon: endIcon }).addTo(newMap);

        // Ajustar vista a la ruta
        newMap.fitBounds(polyline.getBounds(), { padding: [50, 50] });

        setMap(newMap);
      }
    };

    document.head.appendChild(script);

    return () => {
      if (map && map.remove) {
        map.remove();
      }
    };
  }, [map]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-200 via-yellow-100 to-orange-200 flex items-center justify-center p-4">
      {/* Decorative circles */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-yellow-300 rounded-full opacity-30 blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-300 rounded-full opacity-30 blur-3xl"></div>

      {/* Main container */}
      <div className="relative w-full max-w-sm bg-white rounded-3xl shadow-2xl overflow-hidden">
        {/* Map Section */}
        <div className="relative h-96 bg-gray-100">
          {/* Back button */}
          <button className="absolute top-4 left-4 z-10 bg-white w-10 h-10 rounded-full shadow-lg flex items-center justify-center hover:bg-gray-50 transition">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Map container */}
          <div ref={mapRef} className="w-full h-full"></div>

          {/* Distance badge */}
          <div className="absolute bottom-4 left-4 bg-orange-400 text-white px-6 py-3 rounded-full shadow-lg">
            <span className="text-2xl font-bold">2.03</span>
            <span className="text-sm ml-1">KM</span>
          </div>
        </div>

        {/* Activity Card */}
        <div className="px-6 py-4">
          <div className="bg-gray-900 rounded-2xl p-5 flex items-center space-x-4">
            <div className="bg-white bg-opacity-20 p-3 rounded-xl">
              
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13.49 5.48c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm-3.6 13.9l1-4.4 2.1 2v6h2v-7.5l-2.1-2 .6-3c1.3 1.5 3.3 2.5 5.5 2.5v-2c-1.9 0-3.5-1-4.3-2.4l-1-1.6c-.4-.6-1-1-1.7-1-.3 0-.5.1-.8.1l-5.2 2.2v4.7h2v-3.4l1.8-.7-1.6 8.1-4.9-1-.4 2 7 1.4z"/>
              </svg>

            </div>
            <div className="flex-1">
              <h3 className="text-white font-semibold text-lg">Running</h3>
              <p className="text-gray-400 text-sm">3000 meters per day</p>
              <div className="mt-2 bg-gray-800 rounded-full h-1.5 overflow-hidden">
                <div className="bg-orange-400 h-full rounded-full" style={{ width: '67.6%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="px-6 pb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Today</h2>
          <div className="grid grid-cols-3 gap-4">
            {/* Distance */}
            <div className="text-center">
              <div className="bg-blue-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                <svg className="w-6 h-6 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                </svg>
              </div>
              <p className="text-2xl font-bold text-gray-900">2.03</p>
              <p className="text-xs text-gray-500">Kilometer</p>
            </div>

            {/* Time */}
            <div className="text-center">
              <div className="bg-green-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                <svg className="w-6 h-6 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <p className="text-2xl font-bold text-gray-900">15</p>
              <p className="text-xs text-gray-500">minutes</p>
            </div>

            {/* Calories */}
            <div className="text-center">
              <div className="bg-orange-50 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-2">
                <svg className="w-6 h-6 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" />
                </svg>
              </div>
              <p className="text-2xl font-bold text-gray-900">75</p>
              <p className="text-xs text-gray-500">Calories</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}