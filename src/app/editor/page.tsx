'use client';

import MapEditor from "@/components/editor/MapEditor";
import EditorControls from "@/components/editor/EditorControls";
import { useMapStore } from "@/store/useMapStore";

import { useState } from 'react';
import { Settings2, X, Check } from 'lucide-react';

const PAPER_SIZES = [
  { name: 'A2', label: '42x59 cm', value: 'A2' },
  { name: 'A3', label: '29x42 cm', value: 'A3' },
  { name: 'A4', label: '21x29 cm', value: 'A4' },
  { name: 'Poster', label: '50x70 cm', value: '50x70cm' },
  { name: 'Poster L', label: '70x100 cm', value: '70x100cm' },
  { name: 'US Poster', label: '18x24 in', value: '18x24in' },
];

export default function EditorPage() {
  const { title, subtitle, orientation, paperSize, setPaperSize } = useMapStore();
  const [isSizePanelOpen, setIsSizePanelOpen] = useState(false);

  const isPortrait = orientation === 'portrait';

  return (
    <div className="flex flex-col lg:flex-row h-screen w-full bg-slate-50">
      {/* Left side: Map Canvas */}
      <div className="flex-1 relative flex items-center justify-center p-4 md:p-8 overflow-hidden bg-slate-200">

        {/* Paper Size Control (Floating in Canvas Area) */}
        <div className="absolute top-6 right-6 z-20">
          <button
            onClick={() => setIsSizePanelOpen(!isSizePanelOpen)}
            className="flex items-center gap-2 bg-white px-4 py-2 rounded-full shadow-lg hover:shadow-xl transition-all text-slate-700 font-bold text-sm border border-slate-200"
          >
            <Settings2 size={16} />
            <span>{PAPER_SIZES.find(p => p.value === paperSize)?.name || 'Size'}</span>
          </button>

          {/* Dropdown Panel */}
          {isSizePanelOpen && (
            <div className="absolute top-12 right-0 bg-white p-2 rounded-xl shadow-2xl border border-slate-100 w-64 animate-in fade-in zoom-in-95 duration-200">
              <div className="flex justify-between items-center mb-2 px-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Paper Size</span>
                <button onClick={() => setIsSizePanelOpen(false)}><X size={14} className="text-slate-400 hover:text-slate-600" /></button>
              </div>
              <div className="grid grid-cols-1 gap-1">
                {PAPER_SIZES.map((size) => (
                  <button
                    key={size.value}
                    onClick={() => {
                      setPaperSize(size.value);
                      setIsSizePanelOpen(false);
                    }}
                    className={`flex items-center justify-between px-3 py-2 rounded-lg text-left transition-colors ${paperSize === size.value
                        ? 'bg-blue-50 text-blue-700 font-semibold'
                        : 'hover:bg-slate-50 text-slate-600'
                      }`}
                  >
                    <div>
                      <div className="text-sm">{size.name}</div>
                      <div className="text-[10px] opacity-70">{size.label}</div>
                    </div>
                    {paperSize === size.value && <Check size={14} />}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        <div
          className={`w-full h-full max-w-[90%] max-h-[90%] shadow-2xl relative bg-white transition-all duration-500 ease-in-out ${isPortrait ? 'aspect-[1/1.414]' : 'aspect-[1.414/1]'
            }`}
          style={{
            height: isPortrait ? '80vh' : 'auto',
            width: isPortrait ? 'auto' : '80vw'
          }}
        >
          <MapEditor />
          {/* Duplicate title overlay removed */}
        </div>
      </div>

      {/* Right side: Controls */}
      <div className="w-full lg:w-[450px] bg-white border-l border-slate-200 overflow-y-auto p-6 shadow-xl z-30">
        <EditorControls />
      </div>
    </div>
  );
}
