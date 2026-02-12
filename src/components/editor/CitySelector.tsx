'use client';

import React, { useState, useMemo } from 'react';
import { useMapStore } from '@/store/useMapStore';
import { COLOMBIA_CITIES, City } from '@/data/colombia-cities';
import { Search, MapPin } from 'lucide-react';

export default function CitySelector() {
    const { setCoords, setText } = useMapStore();
    const [searchTerm, setSearchTerm] = useState('');
    const [isOpen, setIsOpen] = useState(false);

    const filteredCities = useMemo(() => {
        if (!searchTerm) {
            // Show featured cities by default
            return COLOMBIA_CITIES.filter(c => c.featured);
        }
        const term = searchTerm.toLowerCase();
        return COLOMBIA_CITIES.filter(c =>
            c.name.toLowerCase().includes(term) ||
            c.department.toLowerCase().includes(term)
        );
    }, [searchTerm]);

    const handleSelectCity = (city: City) => {
        setCoords(city.lat, city.lng);
        setText(city.name, `${city.department}, Colombia`);
        setSearchTerm(''); // Clear search on select? or keep it? user preference. Let's clear to show selection.
        setIsOpen(false);
    };

    return (
        <div className="relative">
            <label className="text-xs uppercase tracking-wider text-slate-400 font-bold mb-1 block">Search City</label>

            <div className="relative">
                <input
                    type="text"
                    value={searchTerm}
                    onChange={(e) => {
                        setSearchTerm(e.target.value);
                        if (!isOpen) setIsOpen(true);
                    }}
                    onFocus={() => setIsOpen(true)}
                    className="w-full p-2 pl-9 border border-slate-200 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 bg-slate-50"
                    placeholder="Type to search (e.g. Ipiales)..."
                />
                <Search className="absolute left-3 top-2.5 text-slate-400" size={16} />
            </div>

            {isOpen && (
                <>
                    <div
                        className="fixed inset-0 z-10"
                        onClick={() => setIsOpen(false)}
                    />
                    <div className="absolute z-20 w-full mt-1 bg-white border border-slate-200 rounded-md shadow-xl max-h-60 overflow-y-auto">
                        {filteredCities.length === 0 ? (
                            <div className="p-3 text-sm text-slate-500 text-center">No cities found</div>
                        ) : (
                            <ul>
                                {filteredCities.map((city) => (
                                    <li key={`${city.name}-${city.department}`}>
                                        <button
                                            onClick={() => handleSelectCity(city)}
                                            className="w-full text-left p-2 hover:bg-slate-50 flex items-center gap-2 transition-colors border-b border-slate-50 last:border-0"
                                        >
                                            <MapPin size={14} className="text-blue-500 shrink-0" />
                                            <div>
                                                <div className="font-semibold text-slate-800 text-sm">{city.name}</div>
                                                <div className="text-xs text-slate-500">{city.department}</div>
                                            </div>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </>
            )}
        </div>
    );
}
