import { create } from 'zustand';

interface MapState {
  lat: number;
  lng: number;
  zoom: number;
  style: string;
  title: string;
  subtitle: string;
  orientation: 'portrait' | 'landscape';
  paperSize: string;
  showLabels: boolean;
  isCustomMode: boolean;
  mapColors: {
    background: string;
    nature: string;
    infrastructure: string;
    highway: string;
    urban: string;
    rural: string;
    water: string;
    text: string;
    building: string;
    border: string;
    airport: string;
  };
  textStyle: 'box' | 'gradient' | 'minimal';
  setCoords: (lat: number, lng: number) => void;
  setZoom: (zoom: number) => void;
  setStyle: (style: string) => void;
  setText: (title: string, subtitle: string) => void;
  setOrientation: (orientation: 'portrait' | 'landscape') => void;
  setPaperSize: (size: string) => void;
  setShowLabels: (show: boolean) => void;
  setIsCustomMode: (isCustom: boolean) => void;
  setTextStyle: (style: 'box' | 'gradient' | 'minimal') => void;
  setMapColor: (key: 'background' | 'nature' | 'infrastructure' | 'highway' | 'urban' | 'rural' | 'water' | 'text' | 'building' | 'border' | 'airport', color: string) => void;
}

export const useMapStore = create<MapState>((set) => ({
  lat: 6.2442, // Medellín default
  lng: -75.5812,
  zoom: 12,
  style: 'mapbox://styles/mapbox/light-v11', // Default to Light for custom mode base
  title: 'MEDELLÍN',
  subtitle: '6.2442° N, 75.5812° W',
  orientation: 'portrait',
  paperSize: '50x70cm',
  textStyle: 'box', // Default text style
  showLabels: false, // Default labels OFF as requested
  isCustomMode: false,
  mapColors: {
    background: '#ffffff', // Default white background
    nature: '#e6e6e6',
    infrastructure: '#d0d0d0',
    highway: '#000000',
    urban: '#333333',
    rural: '#cccccc',
    water: '#e0e0e0',
    text: '#000000',
    building: '#d9d9d9', // Default building color
    border: '#a0a0a0', // Default border color
    airport: '#808080', // Default airport color
  },
  setCoords: (lat, lng) => set({ lat, lng }),
  setZoom: (zoom) => set({ zoom }),
  setStyle: (style) => set({ style }),
  setText: (title, subtitle) => set({ title, subtitle }),
  setOrientation: (orientation) => set({ orientation }),
  setPaperSize: (paperSize) => set({ paperSize }),
  setShowLabels: (showLabels) => set({ showLabels }),
  setIsCustomMode: (isCustomMode) => set({ isCustomMode }),
  setTextStyle: (textStyle) => set({ textStyle }),
  setMapColor: (key, color) =>
    set((state) => ({
      mapColors: { ...state.mapColors, [key]: color }
    })),
}));
