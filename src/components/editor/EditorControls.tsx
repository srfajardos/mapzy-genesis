'use client';

import React from 'react';
import { useMapStore } from '@/store/useMapStore';
import CitySelector from './CitySelector';
import { COLOMBIA_CITIES } from '@/data/colombia-cities';
import { Layout, Map as MapIcon, Type, Smartphone, Monitor, Palette, Shuffle, LocateFixed, Wand2 } from 'lucide-react';

const MAP_STYLES = [
  { name: 'Light', url: 'mapbox://styles/mapbox/light-v11' },
  { name: 'Dark', url: 'mapbox://styles/mapbox/dark-v11' },
  { name: 'Satellite', url: 'mapbox://styles/mapbox/satellite-v9' },
];

const PAPER_SIZES = [
  { name: 'A2', label: '42x59 cm', value: 'A2' },
  { name: 'A3', label: '29x42 cm', value: 'A3' },
  { name: 'A4', label: '21x29 cm', value: 'A4' },
  { name: 'Poster', label: '50x70 cm', value: '50x70cm' },
  { name: 'Poster L', label: '70x100 cm', value: '70x100cm' },
  { name: 'US Poster', label: '18x24 in', value: '18x24in' },
];

const TEXT_STYLES = [
  { id: 'box', name: 'Classic Box', description: 'Solid container' },
  { id: 'minimal', name: 'Minimal', description: 'Clean glass effect' },
  { id: 'gradient', name: 'Modern Fade', description: 'Text over map' },
];

export default function EditorControls() {
  const {
    style,
    setStyle,
    title,
    subtitle,
    setText,
    orientation,
    setOrientation,
    setCoords,
    setZoom,
    showLabels,
    setShowLabels,
    mapColors,
    setMapColor,
    isCustomMode,
    setIsCustomMode,
    paperSize,
    setPaperSize,
    textStyle,
    setTextStyle
  } = useMapStore();

  const [isRandomizing, setIsRandomizing] = React.useState(false);

  // Helper to get random item from array
  const randomItem = (arr: string[]) => arr[Math.floor(Math.random() * arr.length)];

  const handleRandomize = () => {
    setIsRandomizing(true);
    setIsCustomMode(true);

    // Curated palettes parts to mix
    const backgrounds = ['#f0f2f5', '#eef2f3', '#fff1eb', '#ebedee', '#FDFBF7', '#1a1a1a', '#2d3436'];
    const waters = ['#b8c6db', '#89f7fe', '#a1c4fd', '#c2e9fb', '#accbee', '#74b9ff', '#0984e3'];
    const roads = ['#2c3e50', '#000000', '#434343', '#596164', '#1e3c72', '#636e72', '#b2bec3'];
    const natures = ['#d4fc79', '#96e6a1', '#84fab0', '#e0c3fc', '#f5f7fa', '#badc58', '#6ab04c'];
    const buildings = ['#d9d9d9', '#b2bec3', '#dfe6e9', '#636e72', '#2d3436'];
    const accents = ['#e17055', '#d63031', '#0984e3', '#00b894', '#6c5ce7', '#fdcb6e'];

    // Simulate "slot machine" effect
    let iterations = 0;
    const interval = setInterval(() => {
      setMapColor('background', randomItem(backgrounds));
      setMapColor('water', randomItem(waters));
      setMapColor('highway', randomItem(roads));
      setMapColor('urban', randomItem(roads));
      setMapColor('rural', randomItem(roads));
      setMapColor('nature', randomItem(natures));
      setMapColor('building', randomItem(buildings));
      setMapColor('border', randomItem(roads));
      setMapColor('airport', randomItem(accents));
      setMapColor('text', randomItem(roads));

      iterations++;
      if (iterations > 5) {
        clearInterval(interval);
        setIsRandomizing(false);
      }
    }, 100);
  };

  const handleTeleport = () => {
    const randomCity = COLOMBIA_CITIES[Math.floor(Math.random() * COLOMBIA_CITIES.length)];
    setCoords(randomCity.lat, randomCity.lng);
    setZoom(13); // Reset zoom to a good view

    // Smart Title Update
    const displaySubtitle = randomCity.name === 'BOGOTÁ' ? 'DISTRITO CAPITAL' : randomCity.department.toUpperCase();
    setText(randomCity.name, displaySubtitle);
  };

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-900 mb-2">Map Customizer</h1>
        <p className="text-slate-500 text-sm">Create your custom map poster.</p>
      </div>

      {/* Magic Tools (Teleport Only) */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-slate-700 font-semibold mb-2">
          <Wand2 size={18} />
          <h2>Magic Tools</h2>
        </div>
        <div className="grid grid-cols-1 gap-3">
          <button
            onClick={handleTeleport}
            className="flex flex-col items-center justify-center p-4 bg-gradient-to-br from-emerald-500 to-teal-600 text-white rounded-lg shadow-md hover:shadow-lg transition-all active:scale-95"
          >
            <LocateFixed size={20} className="mb-2" />
            <span className="text-sm font-bold">Teletranspórtame</span>
            <span className="text-[10px] opacity-80">Random City</span>
          </button>
        </div>
      </section>

      {/* Text Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-slate-700 font-semibold mb-2">
          <Type size={18} />
          <h2>Typography & Location</h2>
        </div>
        <div className="space-y-3">
          <CitySelector />

          <div>
            <label className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1 block">Title</label>
            <input
              type="text"
              value={title}
              onChange={(e) => setText(e.target.value, subtitle)}
              className="w-full p-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
              placeholder="e.g. MEDELLÍN"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1 block">Subtitle</label>
            <input
              type="text"
              value={subtitle}
              onChange={(e) => setText(title, e.target.value)}
              className="w-full p-2 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
              placeholder="e.g. 6.2442° N, 75.5812° W"
            />
          </div>

          {/* Text Style Selector */}
          <div>
            <label className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-2 block">Layout Style</label>
            <div className="grid grid-cols-3 gap-2">
              {TEXT_STYLES.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setTextStyle(t.id as any)}
                  className={`p-2 rounded border text-center transition-all ${textStyle === t.id
                    ? 'border-blue-600 bg-blue-50 text-blue-700 font-semibold'
                    : 'border-slate-200 hover:border-blue-300 text-slate-600'
                    }`}
                >
                  <div className="text-xs font-bold mb-1">{t.name}</div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Map Settings Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-700 font-semibold">
            <Layout size={18} />
            <h2>Map Settings</h2>
          </div>
        </div>

        <div className="flex items-center justify-between p-3 bg-slate-50 rounded-md border border-slate-200">
          <span className="text-sm text-slate-600 font-medium">Show Labels</span>
          <button
            onClick={() => setShowLabels(!showLabels)}
            className={`w-11 h-6 flex items-center rounded-full transition-colors duration-200 ease-in-out px-1 ${showLabels ? 'bg-blue-600' : 'bg-slate-300'}`}
          >
            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transform transition-transform duration-200 ${showLabels ? 'translate-x-5' : 'translate-x-0'}`} />
          </button>
        </div>
      </section>

      {/* Style Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-slate-700 font-semibold mb-2">
          <MapIcon size={18} />
          <h2>Base Style</h2>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {MAP_STYLES.map((s) => (
            <button
              key={s.url}
              onClick={() => {
                setIsCustomMode(false);
                setStyle(s.url);
              }}
              className={`p-3 text-sm rounded-md border transition-all ${style === s.url && !isCustomMode
                ? 'bg-blue-600 border-blue-600 text-white shadow-md'
                : 'bg-white border-slate-200 text-slate-600 hover:border-blue-400'
                }`}
            >
              {s.name}
            </button>
          ))}
          {/* Custom Button */}
          <button
            onClick={() => setIsCustomMode(true)}
            className={`p-3 text-sm rounded-md border transition-all ${isCustomMode
              ? 'bg-blue-600 border-blue-600 text-white shadow-md'
              : 'bg-white border-slate-200 text-slate-600 hover:border-blue-400'
              }`}
          >
            Custom
          </button>
        </div>
      </section>

      {/* Color Customizer Section - Only visible in Custom Mode */}
      {isCustomMode && (
        <section className="space-y-4 animate-in fade-in zoom-in duration-300">

          {/* Randomizer Button */}
          <button
            onClick={handleRandomize}
            disabled={isRandomizing}
            className="w-full flex items-center justify-center gap-2 p-3 bg-gradient-to-r from-purple-500 to-indigo-600 text-white rounded-md shadow-md hover:shadow-lg transition-all active:scale-95 disabled:opacity-70 mb-4"
          >
            <Shuffle size={18} className={` ${isRandomizing ? 'animate-spin' : ''}`} />
            <span className="font-bold text-sm">Inspírame (Random Colors)</span>
          </button>

          <div className="flex items-center gap-2 text-slate-700 font-semibold mb-2">
            <Palette size={18} />
            <h2>Color Scheme</h2>
          </div>
          <div className="space-y-3 bg-slate-50 p-4 rounded-md border border-slate-200">

            {/* Terrain Group */}
            <div className="pb-3 border-b border-slate-200">
              <span className="text-xs uppercase font-bold text-slate-400 mb-2 block">Terrain</span>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-slate-600">Land & Usage</label>
                <div className="flex flex-col items-end">
                  <input
                    type="color"
                    value={mapColors?.background || '#ffffff'}
                    onChange={(e) => setMapColor('background', e.target.value)}
                    className="h-8 w-14 cursor-pointer rounded border border-slate-300"
                    title="Controls Background & Land Use"
                  />
                  <span className="text-[10px] text-slate-400">Controls Land & Use</span>
                </div>
              </div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-slate-600">Nature & Parks</label>
                <input
                  type="color"
                  value={mapColors?.nature || '#e6e6e6'}
                  onChange={(e) => setMapColor('nature', e.target.value)}
                  className="h-8 w-14 cursor-pointer rounded border border-slate-300"
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm text-slate-600">Water</label>
                <input
                  type="color"
                  value={mapColors?.water || '#e0e0e0'}
                  onChange={(e) => setMapColor('water', e.target.value)}
                  className="h-8 w-14 cursor-pointer rounded border border-slate-300"
                />
              </div>
            </div>

            {/* Structures & Borders */}
            <div className="pb-3 border-b border-slate-200">
              <span className="text-xs uppercase font-bold text-slate-400 mb-2 block">Structures</span>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-slate-600">Buildings</label>
                <input
                  type="color"
                  value={mapColors?.building || '#d9d9d9'}
                  onChange={(e) => setMapColor('building', e.target.value)}
                  className="h-8 w-14 cursor-pointer rounded border border-slate-300"
                />
              </div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-slate-600">Airports</label>
                <input
                  type="color"
                  value={mapColors?.airport || '#808080'}
                  onChange={(e) => setMapColor('airport', e.target.value)}
                  className="h-8 w-14 cursor-pointer rounded border border-slate-300"
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm text-slate-600">Borders</label>
                <input
                  type="color"
                  value={mapColors?.border || '#a0a0a0'}
                  onChange={(e) => setMapColor('border', e.target.value)}
                  className="h-8 w-14 cursor-pointer rounded border border-slate-300"
                />
              </div>
            </div>

            {/* Roads */}
            <div>
              <span className="text-xs uppercase font-bold text-slate-400 mb-2 block">Road Network</span>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-slate-600">Highways</label>
                <input
                  type="color"
                  value={mapColors?.highway || '#000000'}
                  onChange={(e) => setMapColor('highway', e.target.value)}
                  className="h-8 w-14 cursor-pointer rounded border border-slate-300"
                />
              </div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-sm text-slate-600">Urban Streets</label>
                <input
                  type="color"
                  value={mapColors?.urban || '#333333'}
                  onChange={(e) => setMapColor('urban', e.target.value)}
                  className="h-8 w-14 cursor-pointer rounded border border-slate-300"
                />
              </div>
              <div className="flex items-center justify-between">
                <label className="text-sm text-slate-600">Rural Roads</label>
                <input
                  type="color"
                  value={mapColors?.rural || '#cccccc'}
                  onChange={(e) => setMapColor('rural', e.target.value)}
                  className="h-8 w-14 cursor-pointer rounded border border-slate-300"
                />
              </div>
            </div>

            {showLabels && (
              <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                <label className="text-sm text-slate-600">Text & Icons</label>
                <input
                  type="color"
                  value={mapColors?.text || '#000000'}
                  onChange={(e) => setMapColor('text', e.target.value)}
                  className="h-8 w-14 cursor-pointer rounded border border-slate-300"
                />
              </div>
            )}
          </div>
        </section>
      )}

      {/* Layout Section */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-slate-700 font-semibold mb-2">
          <Layout size={18} />
          <h2>Layout</h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setOrientation('portrait')}
            className={`flex-1 flex items-center justify-center gap-2 p-3 text-sm rounded-md border transition-all ${orientation === 'portrait'
              ? 'bg-blue-600 border-blue-600 text-white shadow-md'
              : 'bg-white border-slate-200 text-slate-600 hover:border-blue-400'
              }`}
          >
            <Smartphone size={16} />
            Portrait
          </button>
          <button
            onClick={() => setOrientation('landscape')}
            className={`flex-1 flex items-center justify-center gap-2 p-3 text-sm rounded-md border transition-all ${orientation === 'landscape'
              ? 'bg-blue-600 border-blue-600 text-white shadow-md'
              : 'bg-white border-slate-200 text-slate-600 hover:border-blue-400'
              }`}
          >
            <Monitor size={16} />
            Landscape
          </button>
        </div>
      </section>
    </div>
  );
}
