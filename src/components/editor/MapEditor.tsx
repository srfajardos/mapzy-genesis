'use client';

import React, { useCallback } from 'react';
import Map from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useMapStore } from '@/store/useMapStore';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

export default function MapEditor() {
  const { lat, lng, zoom, style, showLabels, mapColors, isCustomMode, orientation, title, subtitle, paperSize, textStyle, setCoords, setZoom, setTextStyle } = useMapStore();
  const mapRef = React.useRef<any>(null);

  // Fix: Force map resize when orientation changes
  React.useEffect(() => {
    if (mapRef.current) {
      setTimeout(() => {
        mapRef.current.resize();
      }, 100); // Small delay to allow container validation
    }
  }, [orientation, paperSize]);

  // Handle Label Visibility and Colors
  React.useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current.getMap();

    const updateMapStyle = () => {
      // Check if style is loaded before trying to set properties
      if (!map.isStyleLoaded()) return;

      const layers = map.getStyle().layers;

      // Define colors based on mode (Preset vs Custom)
      let activeColors = { ...mapColors }; // Default to current state

      // HARDCODED PRESETS (Override store values when NOT in custom mode)
      if (!isCustomMode) {
        if (style.includes('dark')) {
          // Dark Mode Preset
          activeColors = {
            ...activeColors,
            background: '#000000', // Black Land
            nature: '#1a1a1a', // Dark Grey Nature
            water: '#444444', // Med Grey Water
            highway: '#ffffff', // White Highways
            urban: '#aaaaaa', // Light Grey Streets
            rural: '#444444', // Dim roads 
            building: '#333333', // Dark Buildings
            border: '#666666',
            airport: '#ffffff',
            text: '#aaaaaa'
          };
        } else if (style.includes('light')) {
          // Light Mode Preset
          activeColors = {
            ...activeColors,
            background: '#ffffff', // White Land
            nature: '#f2f2f2', // Light Grey Nature
            water: '#cccccc', // Grey Water
            highway: '#000000', // Black Highways
            urban: '#666666', // Dark Grey Streets
            rural: '#cccccc', // Faded roads
            building: '#d9d9d9', // Light Buildings
            border: '#999999',
            airport: '#000000',
            text: '#333333'
          };
        } else {
          // Satellite/Other - Don't apply vector colors
          return;
        }
      }

      layers.forEach((layer: any) => {
        // 1. Label Visiblity (Symbols)
        if (layer.type === 'symbol') {
          try {
            if (map.getLayer(layer.id)) {
              map.setLayoutProperty(
                layer.id,
                'visibility',
                showLabels ? 'visible' : 'none'
              );
            }
          } catch (e) { console.warn('Could not set visibility for layer', layer.id); }

          // Text Color
          if (showLabels && activeColors?.text) {
            try {
              if (map.getLayer(layer.id)) {
                map.setPaintProperty(layer.id, 'text-color', activeColors.text);
                if (layer.paint && layer.paint['icon-color']) {
                  map.setPaintProperty(layer.id, 'icon-color', activeColors.text);
                }
              }
            } catch (e) { }
          }
        }

        // 2. Coloring Logic (Applies to both Custom AND Presets now)
        if (activeColors) {
          try {
            // Background (Land)
            if (layer.id === 'background' || layer.type === 'background') {
              if (map.getLayer(layer.id)) map.setPaintProperty(layer.id, 'background-color', activeColors.background);
            }

            // Water
            if (layer.id.includes('water')) {
              if (map.getLayer(layer.id)) map.setPaintProperty(layer.id, 'fill-color', activeColors.water);
            }

            // Landuse (Nature/Parks)
            if (layer.id.includes('landuse') || layer.id.includes('national-park') || layer.id.includes('park') || (layer['source-layer'] === 'landuse')) {
              if (layer.type === 'fill' && map.getLayer(layer.id)) {
                map.setPaintProperty(layer.id, 'fill-color', activeColors.nature);
              }
            }

            // Buildings & Structures
            if (layer.id.includes('building') || layer.id.includes('structure')) {
              if (layer.type === 'fill' && map.getLayer(layer.id)) {
                map.setPaintProperty(layer.id, 'fill-color', activeColors.building);
              }
              if (layer.type === 'line' && map.getLayer(layer.id)) { // structure lines
                map.setPaintProperty(layer.id, 'line-color', activeColors.building);
              }
            }

            // Airports
            if (layer.id.includes('aeroway')) {
              if (layer.type === 'fill' && map.getLayer(layer.id)) {
                map.setPaintProperty(layer.id, 'fill-color', activeColors.airport);
              }
              if (layer.type === 'line' && map.getLayer(layer.id)) {
                map.setPaintProperty(layer.id, 'line-color', activeColors.airport);
              }
            }

            // Borders
            if (layer.id.includes('admin') || layer.id.includes('boundary')) {
              if (layer.type === 'line' && map.getLayer(layer.id)) {
                map.setPaintProperty(layer.id, 'line-color', activeColors.border);
              }
            }

            // ROADS - Technical Fix using MATCH expressions
            if (layer.type === 'line' && (layer.id.includes('road') || layer.id.includes('tunnel') || layer.id.includes('bridge'))) {
              if (map.getLayer(layer.id)) {
                // Use MATCH expression to differentiate road classes within the SAME layer
                map.setPaintProperty(layer.id, 'line-color', [
                  'match',
                  ['get', 'class'],
                  ['motorway', 'trunk', 'primary', 'motorway_link', 'trunk_link', 'primary_link'], activeColors.highway,
                  ['secondary', 'tertiary', 'street', 'secondary_link', 'tertiary_link', 'street_limited'], activeColors.urban,
                  activeColors.rural // Fallback for minor, path, track, service
                ]);
              }
            }

          } catch (e) { console.warn('Error setting custom color', e); }
        }
      });
    };

    // Force update on load AND style load to ensure presets trigger immediately
    if (map.isStyleLoaded()) {
      updateMapStyle();
    }
    map.on('load', updateMapStyle);

    // Fix: Wait a tick for style to be truly ready before applying paints, specifically for Dark/Light switches
    const onStyleData = (e: any) => {
      if (e.dataType === 'style') {
        setTimeout(updateMapStyle, 10);
      }
    };
    map.on('styledata', onStyleData);

    return () => {
      map.off('load', updateMapStyle);
      map.off('styledata', onStyleData);
    };
  }, [showLabels, style, mapColors, isCustomMode]);

  // Format Dynamic Coordinates for Display
  const displaySubtitle = React.useMemo(() => {
    // If not manual subtitle (check if it matches default format), update with dynamic
    return `${lat.toFixed(4)}° N, ${lng.toFixed(4)}° W`;
  }, [lat, lng]);


  const onMove = useCallback((evt: any) => {
    // Update store with center coordinates in real-time
    const { longitude, latitude, zoom: newZoom } = evt.viewState;
    setCoords(latitude, longitude);
    setZoom(newZoom);
  }, [setCoords, setZoom]);

  // Text Styling Classes
  const getContainerStyle = () => {
    if (textStyle === 'gradient') {
      // Gradient Overlay
      const isDark = style.includes('dark');
      const gradientColor = isDark ? 'from-black/0 via-black/50 to-black/90' : 'from-white/0 via-white/50 to-white/90';
      return `absolute bottom-0 left-0 right-0 p-8 pb-12 bg-gradient-to-t ${gradientColor} text-center pointer-events-none`;
    }
    if (textStyle === 'minimal') {
      // Minimal Box
      return "absolute bottom-8 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur-sm px-6 py-4 rounded-sm shadow-sm border border-slate-200 text-center min-w-[200px] pointer-events-none";
    }
    // Default Box
    return "absolute bottom-12 left-1/2 -translate-x-1/2 bg-white px-8 py-6 shadow-xl border-4 border-slate-900 text-center min-w-[300px] pointer-events-none";
  };

  const getTextStyle = () => {
    if (textStyle === 'gradient') {
      const isDark = style.includes('dark');
      return isDark ? 'text-white' : 'text-slate-900';
    }
    return 'text-slate-900';
  };

  // Define Paper Sizes for the dropdown
  const PAPER_SIZES = [
    { name: 'A2', value: 'A2' },
    { name: 'A3', value: 'A3' },
    { name: 'A4', value: 'A4' },
    { name: '50x70cm', value: '50x70cm' },
    { name: '70x100cm', value: '70x100cm' },
    { name: '18x24in', value: '18x24in' },
  ];


  return (
    <div className="w-full h-full relative group">
      <Map
        ref={mapRef}
        mapboxAccessToken={MAPBOX_TOKEN}
        latitude={lat}
        longitude={lng}
        zoom={zoom}
        onMove={onMove} // Use onMove for real-time updates
        mapStyle={style}
        style={{ width: '100%', height: '100%' }}
        attributionControl={false}
      />

      {/* Title Block Overlay */}
      <div className={getContainerStyle()}>
        <h1 className={`text-4xl font-black tracking-widest uppercase mb-1 ${getTextStyle()}`} style={{ fontFamily: 'Oswald, sans-serif' }}>
          {title}
        </h1>
        <p className={`text-sm tracking-[0.2em] font-light uppercase ${getTextStyle()}`}>
          {displaySubtitle}
        </p>
      </div>

    </div>
  );
}
