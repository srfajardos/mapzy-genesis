'use client';

import React, { useCallback, useRef, useMemo, useEffect } from 'react';
import Map from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useMapStore } from '@/store/useMapStore';
import { MAP_THEMES } from '@/data/mapThemes';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

export default function MapEditor() {
  const {
    lat, lng, zoom, theme, showLabels, mapColors, 
    isCustomMode, title, subtitle, textStyle, orientation, paperSize,
    setCoords, setZoom 
  } = useMapStore();

  const mapRef = useRef<any>(null);
  const isInternalMove = useRef(false);
  
  const activeTheme = useMemo(() => 
    MAP_THEMES[theme as keyof typeof MAP_THEMES] || MAP_THEMES.light, 
  [theme]);

  // MASTER THEME & LABELS FUNCTION
  const applyTheme = useCallback(() => {
    if (!mapRef.current) return;
    const map = mapRef.current.getMap();
    if (!map.isStyleLoaded()) return;

    const layers = map.getStyle().layers;
    if (!layers) return;

    const colors = isCustomMode ? {
      water: mapColors.water,
      land: mapColors.background,
      road_major: mapColors.highway,
      road_minor: mapColors.rural,
      building: mapColors.building,
      nature: mapColors.nature,
      border: mapColors.border,
      text: mapColors.text,
      urban: mapColors.urban
    } : {
      ...activeTheme.colors,
      urban: activeTheme.colors.road_minor
    };

    layers.forEach((layer: any) => {
      try {
        // 1. Geometry Painting
        if (layer.id === 'background' || layer.type === 'background') {
          map.setPaintProperty(layer.id, 'background-color', colors.land);
        }
        if (layer.id.includes('water')) {
          if (layer.type === 'fill') map.setPaintProperty(layer.id, 'fill-color', colors.water);
          if (layer.type === 'line') map.setPaintProperty(layer.id, 'line-color', colors.water);
        }
        if (layer.id.includes('landuse') || layer.id.includes('park') || layer['source-layer'] === 'landuse') {
          if (layer.type === 'fill') map.setPaintProperty(layer.id, 'fill-color', colors.nature || colors.land);
        }
        if (layer.id.includes('building') || layer.id.includes('structure')) {
          if (layer.type === 'fill') map.setPaintProperty(layer.id, 'fill-color', colors.building);
        }
        if (layer.type === 'line' && (layer.id.includes('road') || layer.id.includes('tunnel') || layer.id.includes('bridge'))) {
          map.setPaintProperty(layer.id, 'line-color', [
            'match', ['get', 'class'],
            ['motorway', 'trunk', 'primary', 'motorway_link', 'trunk_link', 'primary_link'], colors.road_major,
            ['secondary', 'tertiary', 'street', 'secondary_link', 'tertiary_link'], colors.urban || colors.road_minor,
            colors.road_minor
          ]);
        }
        if (layer.id.includes('admin') || layer.id.includes('boundary')) {
          if (layer.type === 'line') map.setPaintProperty(layer.id, 'line-color', colors.border);
        }

        // 2. Labels Management (Visibility + Color)
        if (layer.type === 'symbol') {
          map.setLayoutProperty(layer.id, 'visibility', showLabels ? 'visible' : 'none');
          if (showLabels && colors.text) {
            map.setPaintProperty(layer.id, 'text-color', colors.text);
            if (layer.paint?.['icon-color']) {
              map.setPaintProperty(layer.id, 'icon-color', colors.text);
            }
          }
        }
      } catch (e) {}
    });
  }, [activeTheme, isCustomMode, mapColors, showLabels]);

  useEffect(() => {
    applyTheme();
  }, [showLabels, applyTheme]);

  useEffect(() => {
    if (!mapRef.current) return;
    const map = mapRef.current.getMap();
    if (!isInternalMove.current) {
      map.flyTo({
        center: [lng, lat],
        zoom: zoom,
        essential: true,
        duration: 1500
      });
    }
    isInternalMove.current = false;
  }, [lat, lng, zoom]);

  useEffect(() => {
    if (mapRef.current) {
      const timer = setTimeout(() => {
        mapRef.current.getMap().resize();
      }, 100);
      return () => clearTimeout(timer);
    }
  }, [orientation, paperSize]);

  // COMPACT & ALIGNED TEXT STYLES
  const getContainerClasses = () => {
    switch (textStyle) {
      case 'minimal':
        return "absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/70 backdrop-blur-sm px-6 py-4 rounded-lg shadow-xl border border-white/20 text-center min-w-[200px] pointer-events-none z-10";
      case 'gradient':
        const isDark = activeTheme.id === 'dark' || activeTheme.id === 'hackerman';
        const grad = isDark ? 'from-black/0 via-black/40 to-black/80' : 'from-white/0 via-white/40 to-white/80';
        return `absolute bottom-0 left-0 right-0 p-4 pt-10 bg-gradient-to-t ${grad} text-center pointer-events-none z-10`;
      case 'box':
      default:
        return "absolute bottom-4 left-1/2 -translate-x-1/2 bg-white px-6 py-5 shadow-[10px_10px_0px_0px_rgba(15,23,42,0.1)] border-[3px] border-slate-900 text-center min-w-[240px] pointer-events-none z-10";
    }
  };

  const getTextColorClass = () => {
    if (textStyle === 'gradient') {
      return (activeTheme.id === 'dark' || activeTheme.id === 'hackerman') ? 'text-white' : 'text-slate-900';
    }
    return 'text-slate-900';
  };

  return (
    <div className="w-full h-full relative group overflow-hidden">
      <div className="w-full h-full absolute inset-0">
        <Map
          key={theme} 
          ref={mapRef}
          mapboxAccessToken={MAPBOX_TOKEN}
          initialViewState={{ longitude: lng, latitude: lat, zoom: zoom }}
          onMove={(evt) => {
            isInternalMove.current = true;
            setCoords(evt.viewState.latitude, evt.viewState.longitude);
            setZoom(evt.viewState.zoom);
          }}
          onLoad={applyTheme}
          onStyleData={applyTheme}
          mapStyle={activeTheme.styleUrl}
          style={{ width: '100%', height: '100%' }}
          attributionControl={false}
        />
      </div>

      {/* COMPACT Dynamic Aesthetic Overlay */}
      <div className={getContainerClasses()}>
        <h1 className={`text-3xl font-black tracking-[0.1em] uppercase mb-0.5 ${getTextColorClass()}`} style={{ fontFamily: 'Oswald, sans-serif' }}>
          {title}
        </h1>
        {subtitle && (
          <p className={`text-sm tracking-[0.2em] font-medium uppercase opacity-80 ${getTextColorClass()}`}>
            {subtitle}
          </p>
        )}
        <p className={`text-[10px] tracking-[0.3em] font-bold uppercase mt-1 opacity-60 ${getTextColorClass()}`}>
          {`${lat.toFixed(4)}° N, ${lng.toFixed(4)}° W`}
        </p>
      </div>
    </div>
  );
}
