'use client';

import React, { useCallback, useRef, useMemo, useEffect } from 'react';
import Map, { MapRef } from 'react-map-gl';
import 'mapbox-gl/dist/mapbox-gl.css';
import { useMapStore } from '@/store/useMapStore';
import { MAP_THEMES } from '@/data/mapThemes';

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;

export default function MapEditor() {
  const {
    lat, lng, zoom, theme, showLabels, mapColors, 
    isCustomMode, title, subtitle, textStyle, orientation, paperSize,
    font, showFrame, labelScale, setCoords, setZoom 
  } = useMapStore();

  const mapRef = useRef<MapRef>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  const activeTheme = useMemo(() => 
    MAP_THEMES[theme as keyof typeof MAP_THEMES] || MAP_THEMES.light, 
  [theme]);

  // VIGILANTE DE TAMAÑO (ResizeObserver)
  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver(() => {
      mapRef.current?.resize();
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  // MASTER THEME & LABELS
  const applyTheme = useCallback(() => {
    const map = mapRef.current?.getMap();
    if (!map || !map.isStyleLoaded()) return;

    const layers = map.getStyle().layers;
    if (!layers) return;

    const colors = isCustomMode ? {
      water: mapColors.water, land: mapColors.background,
      roadMain: mapColors.roadMain, roadStreet: mapColors.roadStreet,
      roadMinor: mapColors.roadMinor, building: mapColors.building,
      nature: mapColors.nature, border: mapColors.border,
      text: mapColors.text, urban: mapColors.urban
    } : {
      ...activeTheme.colors,
      roadMain: activeTheme.colors.road_major,
      roadStreet: activeTheme.colors.road_minor,
      roadMinor: activeTheme.colors.road_minor,
      urban: activeTheme.colors.road_minor
    };

    layers.forEach((layer: any) => {
      try {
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
            ['motorway', 'trunk', 'primary', 'motorway_link', 'trunk_link', 'primary_link'], colors.roadMain,
            ['secondary', 'tertiary', 'secondary_link', 'tertiary_link'], colors.roadStreet,
            ['residential', 'service', 'path', 'pedestrian', 'track', 'road'], colors.roadMinor,
            colors.roadMinor 
          ]);
        }
        if (layer.id.includes('admin') || layer.id.includes('boundary')) {
          if (layer.type === 'line') map.setPaintProperty(layer.id, 'line-color', colors.border);
        }
        if (layer.type === 'symbol') {
          map.setLayoutProperty(layer.id, 'visibility', showLabels ? 'visible' : 'none');
          if (showLabels && colors.text) {
            map.setPaintProperty(layer.id, 'text-color', colors.text);
            if (layer.paint?.['icon-color']) map.setPaintProperty(layer.id, 'icon-color', colors.text);
          }
        }
      } catch (e) {}
    });
  }, [activeTheme, isCustomMode, mapColors, showLabels]);

  useEffect(() => {
    applyTheme();
  }, [showLabels, applyTheme]);

  // INTERACTIVIDAD (FlyTo) - VERSIÓN ULTRA ROBUSTA
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const mapInstance = map.getMap();

    // 1. Verificación de seguridad: ¿Ya estamos allí? (Evita loops y jitter)
    const currentCenter = mapInstance.getCenter();
    const dist = Math.sqrt(Math.pow(currentCenter.lng - lng, 2) + Math.pow(currentCenter.lat - lat, 2));
    if (dist < 0.00001 && Math.abs(mapInstance.getZoom() - zoom) < 0.1) return;

    // 2. Parar cualquier movimiento anterior
    mapInstance.stop();

    // 3. Pequeño delay para permitir que el motor de CSS y el ResizeObserver se asienten
    const timer = setTimeout(() => {
      mapInstance.resize(); // Sincronizar dimensiones finales
      mapInstance.flyTo({ 
        center: [lng, lat], 
        zoom: zoom, 
        duration: 2000,
        essential: true 
      });
    }, 100);

    return () => clearTimeout(timer);
  }, [lat, lng, zoom]);

  const getContainerClasses = () => {
    switch (textStyle) {
      case 'minimal':
        return "absolute bottom-12 left-1/2 -translate-x-1/2 bg-white/40 backdrop-blur-md px-8 py-4 rounded-full shadow-2xl border border-white/30 text-center min-w-[240px] pointer-events-none z-20 transition-all duration-500 origin-bottom";
      case 'gradient':
        return "absolute bottom-0 left-0 w-full flex flex-col items-center justify-end pb-16 pointer-events-none z-20 transition-all duration-500 origin-bottom";
      case 'box':
      default:
        return "absolute bottom-10 left-1/2 -translate-x-1/2 bg-white px-10 py-8 shadow-[15px_15px_0px_0px_rgba(0,0,0,0.05)] border-[1px] border-slate-200 text-center min-w-[300px] pointer-events-none z-20 transition-all duration-500 origin-bottom";
    }
  };

  return (
    <div className="w-full h-full relative bg-slate-200 flex items-center justify-center overflow-hidden">
      <div 
        ref={containerRef}
        className={`w-full h-full transition-all duration-500 ease-in-out relative ${
          showFrame ? 'p-8 bg-white shadow-2xl' : 'p-0 bg-transparent'
        }`}
      >
        <div className="w-full h-full relative overflow-hidden bg-slate-900 shadow-sm">
          <Map
            key={theme} 
            ref={mapRef}
            mapboxAccessToken={MAPBOX_TOKEN}
            initialViewState={{ longitude: lng, latitude: lat, zoom: zoom }}
            onMove={(evt) => {
              // Actualizamos el store solo si el movimiento es significativo para evitar feedback loops
              setCoords(evt.viewState.latitude, evt.viewState.longitude);
              setZoom(evt.viewState.zoom);
            }}
            onLoad={applyTheme}
            onStyleData={applyTheme}
            mapStyle={activeTheme.styleUrl}
            style={{ width: '100%', height: '100%' }}
            attributionControl={false}
          />
          
          {textStyle === 'gradient' && (
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none z-10" />
          )}

          <div 
            className={getContainerClasses()}
            style={{ transform: textStyle === 'gradient' ? `scale(${labelScale})` : `translateX(-50%) scale(${labelScale})` }}
          >
            <div className="text-center">
              <h1 className={`uppercase leading-none mb-2 transition-all duration-500 ${font === 'serif' ? 'font-serif tracking-[0.4em] text-4xl font-light' : 'font-sans tracking-tighter text-5xl font-black'} ${textStyle === 'gradient' ? 'text-white drop-shadow-[0_4px_12px_rgba(0,0,0,0.5)]' : 'text-slate-900'}`}>
                {title}
              </h1>
              {subtitle && (
                <p className={`uppercase tracking-[0.3em] text-xs font-medium opacity-70 transition-all duration-500 ${textStyle === 'gradient' ? 'text-white drop-shadow-md' : 'text-slate-600'}`}>
                  {subtitle}
                </p>
              )}
              <div className={`h-[1px] w-12 mx-auto my-4 transition-all ${textStyle === 'gradient' ? 'bg-white/40' : 'bg-slate-300'}`} />
              <p className={`text-[9px] tracking-[0.4em] font-bold uppercase opacity-50 ${textStyle === 'gradient' ? 'text-white' : 'text-slate-900'}`}>
                {`${lat.toFixed(4)}° N / ${lng.toFixed(4)}° W`}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
