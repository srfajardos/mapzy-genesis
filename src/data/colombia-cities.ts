export interface City {
    name: string;
    department: string;
    lat: number;
    lng: number;
    featured?: boolean;
}

export const COLOMBIA_CITIES: City[] = [
    // Capitales y Principales (Featured)
    { name: 'BOGOTÁ', department: 'Cundinamarca', lat: 4.7110, lng: -74.0721, featured: true },
    { name: 'MEDELLÍN', department: 'Antioquia', lat: 6.2442, lng: -75.5812, featured: true },
    { name: 'CALI', department: 'Valle del Cauca', lat: 3.4516, lng: -76.5320, featured: true },
    { name: 'BARRANQUILLA', department: 'Atlántico', lat: 10.9685, lng: -74.7813, featured: true },
    { name: 'CARTAGENA', department: 'Bolívar', lat: 10.3910, lng: -75.4794, featured: true },
    { name: 'CÚCUTA', department: 'Norte de Santander', lat: 7.8939, lng: -72.5078, featured: true },
    { name: 'BUCARAMANGA', department: 'Santander', lat: 7.1193, lng: -73.1227, featured: true },
    { name: 'PEREIRA', department: 'Risaralda', lat: 4.8133, lng: -75.6961, featured: true },
    { name: 'SANTA MARTA', department: 'Magdalena', lat: 11.2408, lng: -74.1990, featured: true },
    { name: 'IBAGUÉ', department: 'Tolima', lat: 4.4389, lng: -75.2322, featured: true },
    { name: 'PASTO', department: 'Nariño', lat: 1.2136, lng: -77.2811, featured: true },
    { name: 'MANIZALES', department: 'Caldas', lat: 5.0703, lng: -75.5138, featured: true },
    { name: 'NEIVA', department: 'Huila', lat: 2.9273, lng: -75.2819, featured: true },
    { name: 'VILLAVICENCIO', department: 'Meta', lat: 4.1420, lng: -73.6266, featured: true },
    { name: 'ARMENIA', department: 'Quindío', lat: 4.5339, lng: -75.6811, featured: true },
    { name: 'VALLEDUPAR', department: 'Cesar', lat: 10.4631, lng: -73.2532, featured: true },
    { name: 'MONTERÍA', department: 'Córdoba', lat: 8.7480, lng: -75.8814, featured: true },
    { name: 'SINCELEJO', department: 'Sucre', lat: 9.3047, lng: -75.3978, featured: true },
    { name: 'POPAYÁN', department: 'Cauca', lat: 2.4448, lng: -76.6147, featured: true },
    { name: 'TUNJA', department: 'Boyacá', lat: 5.5353, lng: -73.3678, featured: true },
    { name: 'RIOHACHA', department: 'La Guajira', lat: 11.5444, lng: -72.9072, featured: true },
    { name: 'FLORENCIA', department: 'Caquetá', lat: 1.6175, lng: -75.6065, featured: true },
    { name: 'YOPAL', department: 'Casanare', lat: 5.3378, lng: -72.3959, featured: true },
    { name: 'QUIBDÓ', department: 'Chocó', lat: 5.6947, lng: -76.6611, featured: true },

    // Otros Municipios (Sample list, expand as needed or load from larger JSON)
    { name: 'IPIALES', department: 'Nariño', lat: 0.8243, lng: -77.6409 },
    { name: 'TUMACO', department: 'Nariño', lat: 1.7986, lng: -78.8156 },
    { name: 'BELLO', department: 'Antioquia', lat: 6.3373, lng: -75.5579 },
    { name: 'ITAGÜÍ', department: 'Antioquia', lat: 6.1846, lng: -75.5991 },
    { name: 'ENVIGADO', department: 'Antioquia', lat: 6.1759, lng: -75.5917 },
    { name: 'SOACHA', department: 'Cundinamarca', lat: 4.5794, lng: -74.2168 },
    { name: 'GIRARDOT', department: 'Cundinamarca', lat: 4.3015, lng: -74.8071 },
    { name: 'FUSAGASUGÁ', department: 'Cundinamarca', lat: 4.3365, lng: -74.3638 },
    { name: 'ZIPAQUIRÁ', department: 'Cundinamarca', lat: 5.0226, lng: -74.0016 },
    { name: 'DUITAMA', department: 'Boyacá', lat: 5.8272, lng: -73.0336 },
    { name: 'SOGAMOSO', department: 'Boyacá', lat: 5.7145, lng: -72.9339 },
    { name: 'BARRANCABERMEJA', department: 'Santander', lat: 7.0653, lng: -73.8722 },
    { name: 'GIRÓN', department: 'Santander', lat: 7.0682, lng: -73.1698 },
    { name: 'PIEDECUESTA', department: 'Santander', lat: 6.9875, lng: -73.0494 },
    { name: 'FLORIDABLANCA', department: 'Santander', lat: 7.0622, lng: -73.0864 },
    { name: 'PALMIRA', department: 'Valle del Cauca', lat: 3.5394, lng: -76.3036 },
    { name: 'BUGA', department: 'Valle del Cauca', lat: 3.9009, lng: -76.2978 },
    { name: 'TULUÁ', department: 'Valle del Cauca', lat: 4.0847, lng: -76.1969 },
    { name: 'BUENAVENTURA', department: 'Valle del Cauca', lat: 3.8833, lng: -77.0333 },
    { name: 'CARTAGO', department: 'Valle del Cauca', lat: 4.7464, lng: -75.9117 },
    { name: 'DOSQUEBRADAS', department: 'Risaralda', lat: 4.8340, lng: -75.6720 },
    { name: 'SAN ANDRÉS', department: 'San Andrés y Providencia', lat: 12.5847, lng: -81.7006 },
    { name: 'LETICIA', department: 'Amazonas', lat: -4.2153, lng: -69.9406 },
    { name: 'MITÚ', department: 'Vaupés', lat: 1.1983, lng: -70.1733 },
    { name: 'MOCOA', department: 'Putumayo', lat: 1.1528, lng: -76.6521 },
    { name: 'PUERTO CARREÑO', department: 'Vichada', lat: 6.1890, lng: -67.4859 },
    { name: 'SAN JOSÉ DEL GUAVIARE', department: 'Guaviare', lat: 2.5729, lng: -72.6459 },
].sort((a, b) => a.name.localeCompare(b.name));
