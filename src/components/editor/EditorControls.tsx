'use client';

import React from 'react';
import { useMapStore } from '@/store/useMapStore';
import CitySelector from './CitySelector';
import { COLOMBIA_CITIES } from '@/data/colombia-cities';
import { Layout, Map as MapIcon, Type, Smartphone, Monitor, Palette, Shuffle, LocateFixed, Square, ToggleRight, ToggleLeft } from 'lucide-react';

const PRESET_THEMES = [
  { id: 'light', name: 'Light' },
  { id: 'dark', name: 'Dark' },
  { id: 'blueprint', name: 'Blueprint' },
  { id: 'hackerman', name: 'Hackerman' },
];

const TEXT_STYLES = [
  { id: 'box', name: 'Classic' },
  { id: 'minimal', name: 'Minimal' },
  { id: 'gradient', name: 'Modern' },
];

export default function EditorControls() {
  const {
    theme, setTheme, title, subtitle, setText,
    orientation, setOrientation, setCoords, setZoom,
    showLabels, setShowLabels, mapColors, setMapColor,
    isCustomMode, setIsCustomMode, textStyle, setTextStyle,
    font, setFont, showFrame, setShowFrame, labelScale, setLabelScale
  } = useMapStore();

  const [isRandomizing, setIsRandomizing] = React.useState(false);

  const getRandomColor = () => '#' + Math.floor(Math.random()*16777215).toString(16).padStart(6, '0');

  const handleRandomize = () => {
    setIsRandomizing(true);
    setIsCustomMode(true);
    let iterations = 0;
    const interval = setInterval(() => {
      (Object.keys(mapColors) as Array<keyof typeof mapColors>).forEach((key) => {
        setMapColor(key, getRandomColor());
      });
      iterations++;
      if (iterations > 10) {
        clearInterval(interval);
        setIsRandomizing(false);
      }
    }, 80);
  };

  const handleTeleport = () => {
    const randomCity = COLOMBIA_CITIES[Math.floor(Math.random() * COLOMBIA_CITIES.length)];
    setCoords(randomCity.lat, randomCity.lng);
    setZoom(13);
    const displaySubtitle = randomCity.name === 'BOGOTÁ' ? 'DISTRITO CAPITAL' : randomCity.department.toUpperCase();
    setText(randomCity.name, displaySubtitle);
  };

  return (
    <div className="space-y-8 pb-10">
      <div className="border-b border-slate-100 pb-4">
        <h1 className="text-2xl font-black text-slate-900 tracking-tight">MAPZY <span className="text-blue-600 font-light">STUDIO</span></h1>
        <p className="text-slate-400 text-xs uppercase tracking-widest font-bold mt-1">Premium Poster Creator</p>
      </div>

      <section className="space-y-3">
        <button
          onClick={handleTeleport}
          className="w-full group relative overflow-hidden flex items-center justify-center gap-3 p-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-200 hover:shadow-indigo-300 transition-all active:scale-[0.98]"
        >
          <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
          <LocateFixed size={20} />
          <div className="text-left">
            <span className="block text-sm font-bold leading-none">Teletranspórtame</span>
            <span className="text-[10px] opacity-70 uppercase tracking-wider">Aventura Aleatoria</span>
          </div>
        </button>
      </section>

      {/* Typography & Location - RESTORED INPUTS */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-slate-800 font-bold text-sm uppercase tracking-wider">
          <Type size={16} className="text-blue-600" />
          <h2>Typography & Location</h2>
        </div>
        <div className="space-y-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
          <CitySelector />
          
          <div className="space-y-3">
            <div>
              <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1 block">City Name</label>
              <input 
                type="text" 
                value={title} 
                onChange={(e) => setText(e.target.value, subtitle)}
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                placeholder="E.g. MEDELLÍN"
              />
            </div>
            <div>
              <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1 block">Coordinates / Tagline</label>
              <input 
                type="text" 
                value={subtitle} 
                onChange={(e) => setText(title, e.target.value)}
                className="w-full p-2.5 bg-slate-50 border border-slate-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                placeholder="E.g. ANTIOQUIA, COLOMBIA"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setFont('sans')}
              className={`p-3 rounded-lg border text-sm font-bold transition-all ${font === 'sans' ? 'ring-2 ring-blue-500 ring-offset-2 bg-slate-900 text-white border-slate-900' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              Modern Sans
            </button>
            <button
              onClick={() => setFont('serif')}
              className={`p-3 rounded-lg border text-sm font-serif transition-all ${font === 'serif' ? 'ring-2 ring-blue-500 ring-offset-2 bg-slate-900 text-white border-slate-900' : 'border-slate-200 text-slate-600 hover:bg-slate-50'}`}
            >
              Elegant Serif
            </button>
          </div>

          <div className="space-y-2 pt-2">
            <div className="flex justify-between items-center">
              <label className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">Label Size</label>
              <span className="text-[10px] font-mono font-bold text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full">{labelScale.toFixed(1)}x</span>
            </div>
            <input 
              type="range" 
              min="0.5" 
              max="2.0" 
              step="0.1" 
              value={labelScale}
              onChange={(e) => setLabelScale(parseFloat(e.target.value))}
              className="w-full h-1.5 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600"
            />
          </div>

          <div className="grid grid-cols-3 gap-2 pt-2">
            {TEXT_STYLES.map((t) => (
              <button
                key={t.id}
                onClick={() => setTextStyle(t.id as any)}
                className={`py-2 px-1 rounded-md border text-[10px] font-bold uppercase tracking-tighter transition-all ${textStyle === t.id ? 'bg-blue-50 border-blue-200 text-blue-700' : 'border-slate-100 text-slate-400 hover:bg-slate-50'}`}
              >
                {t.name}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Map Style & Frame - RESTORED LABELS TOGGLE */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-slate-800 font-bold text-sm uppercase tracking-wider">
          <MapIcon size={16} className="text-blue-600" />
          <h2>Map Aesthetics</h2>
        </div>
        
        <div className="space-y-2">
          <button
            onClick={() => setShowLabels(!showLabels)}
            className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${showLabels ? 'bg-indigo-50 border-indigo-200 text-indigo-700' : 'bg-white border-slate-200 text-slate-600'}`}
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
              {showLabels ? <ToggleRight size={18} /> : <ToggleLeft size={18} />}
              Show Map Labels
            </div>
          </button>

          <button
            onClick={() => setShowFrame(!showFrame)}
            className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${showFrame ? 'bg-slate-900 text-white border-slate-900 shadow-lg' : 'bg-white border-slate-200 text-slate-600'}`}
          >
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
              <Square size={14} />
              White Gallery Frame
            </div>
            <div className={`w-8 h-4 rounded-full relative transition-colors ${showFrame ? 'bg-blue-500' : 'bg-slate-200'}`}>
              <div className={`absolute top-0.5 w-3 h-3 bg-white rounded-full transition-transform ${showFrame ? 'translate-x-4' : 'translate-x-0'}`} />
            </div>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2 pt-2">
          {PRESET_THEMES.map((s) => (
            <button
              key={s.id}
              onClick={() => { setIsCustomMode(false); setTheme(s.id); }}
              className={`p-3 text-xs font-bold rounded-lg border transition-all ${theme === s.id && !isCustomMode ? 'ring-2 ring-blue-500 ring-offset-2 bg-blue-600 text-white border-blue-600' : 'bg-white border-slate-200 text-slate-500 hover:border-slate-400'}`}
            >
              {s.name}
            </button>
          ))}
          <button
            onClick={() => setIsCustomMode(true)}
            className={`p-3 text-xs font-bold rounded-lg border transition-all ${isCustomMode ? 'ring-2 ring-blue-500 ring-offset-2 bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-200 text-slate-500 hover:border-slate-400'}`}
          >
            Custom Palette
          </button>
        </div>
      </section>

      {isCustomMode && (
        <section className="space-y-4 animate-in slide-in-from-bottom-2 duration-500">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-sm uppercase tracking-wider">
              <Palette size={16} className="text-pink-500" />
              <h2>Color Palette</h2>
            </div>
            <button
              onClick={handleRandomize}
              disabled={isRandomizing}
              className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-all active:scale-95 disabled:opacity-50"
            >
              <Shuffle size={14} className={isRandomizing ? 'animate-spin' : ''} />
              <span className="text-[10px] font-black uppercase tracking-widest">Inspírame</span>
            </button>
          </div>

          <div className="grid grid-cols-2 gap-x-3 gap-y-4 bg-white p-4 rounded-xl border border-slate-100 shadow-sm">
            {[
              { key: 'background', label: 'Land & Grounds' },
              { key: 'water', label: 'Water Bodies' },
              { key: 'nature', label: 'Nature / Parks' },
              { key: 'roadMain', label: 'Highways / Main' },
              { key: 'roadStreet', label: 'Secondary / Streets' },
              { key: 'roadMinor', label: 'Paths / Resid.' },
              { key: 'building', label: 'Buildings' },
              { key: 'border', label: 'Borders' },
            ].map((color) => (
              <div key={color.key} className="flex flex-col gap-1.5">
                <label className="text-[9px] uppercase tracking-widest text-slate-400 font-black">{color.label}</label>
                <div className="flex items-center gap-2">
                  <div className="relative w-8 h-8 rounded-full border border-slate-100 overflow-hidden shadow-sm">
                    <input
                      type="color"
                      value={(mapColors as any)[color.key]}
                      onChange={(e) => setMapColor(color.key as any, e.target.value)}
                      className="absolute inset-[-10px] w-[200%] h-[200%] cursor-pointer"
                    />
                  </div>
                  <span className="text-[9px] font-mono text-slate-400 uppercase">{(mapColors as any)[color.key]}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Orientation */}
      <section className="space-y-4">
        <div className="flex items-center gap-2 text-slate-800 font-bold text-sm uppercase tracking-wider">
          <Layout size={16} className="text-blue-600" />
          <h2>Orientation</h2>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => setOrientation('portrait')}
            className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${orientation === 'portrait' ? 'ring-2 ring-blue-500 ring-offset-2 bg-white border-blue-100 shadow-md' : 'bg-slate-50 border-transparent text-slate-400'}`}
          >
            <Smartphone size={20} className={orientation === 'portrait' ? 'text-blue-600' : ''} />
            <span className="text-[10px] font-bold uppercase">Portrait</span>
          </button>
          <button
            onClick={() => setOrientation('landscape')}
            className={`flex-1 flex flex-col items-center gap-2 p-4 rounded-xl border transition-all ${orientation === 'landscape' ? 'ring-2 ring-blue-500 ring-offset-2 bg-white border-blue-100 shadow-md' : 'bg-slate-50 border-transparent text-slate-400'}`}
          >
            <Monitor size={20} className={orientation === 'landscape' ? 'text-blue-600' : ''} />
            <span className="text-[10px] font-bold uppercase">Landscape</span>
          </button>
        </div>
      </section>
    </div>
  );
}
