export interface MapThemeColors {
  water: string;
  land: string;
  road_major: string;
  road_minor: string;
  building: string;
  nature: string;
  border: string;
  text: string;
}

export interface MapTheme {
  id: string;
  name: string;
  styleUrl: string;
  colors: MapThemeColors;
}

export const MAP_THEMES: Record<string, MapTheme> = {
  light: {
    id: 'light',
    name: 'Light',
    styleUrl: 'mapbox://styles/mapbox/light-v11',
    colors: {
      land: '#ffffff',       // Blanco puro absoluto
      water: '#d4d4d8',      // Gris muy suave
      road_major: '#000000', // NEGRO PURO
      road_minor: '#a1a1aa', // Gris medio
      building: '#e4e4e7',   // Sombra sutil
      nature: '#ffffff',
      border: '#d4d4d8',
      text: '#000000',
    },
  },
  dark: {
    id: 'dark',
    name: 'Dark',
    styleUrl: 'mapbox://styles/mapbox/dark-v11',
    colors: {
      land: '#000000',       // Negro puro absoluto
      water: '#18181b',      // Gris casi negro
      road_major: '#ffffff', // BLANCO PURO
      road_minor: '#52525b', // Gris oscuro
      building: '#18181b',   // Sutil
      nature: '#000000',
      border: '#27272a',
      text: '#ffffff',
    },
  },
  blueprint: {
    id: 'blueprint',
    name: 'Blueprint',
    styleUrl: 'mapbox://styles/mapbox/light-v11',
    colors: {
      land: '#1e3a8a',       // Azul plano fuerte
      water: '#172554',
      road_major: '#ffffff', // Blanco puro
      road_minor: '#93c5fd', // Azul claro
      building: '#1e40af',
      nature: '#1e3a8a',
      border: '#60a5fa',
      text: '#ffffff',
    },
  },
  hackerman: {
    id: 'hackerman',
    name: 'Hackerman',
    styleUrl: 'mapbox://styles/mapbox/dark-v11',
    colors: {
      land: '#000000',
      water: '#0a0a0a',
      road_major: '#22c55e', // Verde terminal
      road_minor: '#166534',
      building: '#052e16',
      nature: '#000000',
      border: '#22c55e',
      text: '#22c55e',
    },
  },
};
