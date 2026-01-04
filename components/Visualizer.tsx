
import React from 'react';

interface VisualizerProps {
  type: 'dna' | 'earth' | 'cell' | 'evolution' | 'comparison';
}

const DNAVisual: React.FC = () => {
  return (
    <div className="w-full h-64 flex items-center justify-center bg-indigo-900 rounded-xl overflow-hidden relative">
      <svg width="400" height="200" viewBox="0 0 400 200">
        {[...Array(12)].map((_, i) => {
          const x = 40 + i * 30;
          const phase = i * 0.5;
          return (
            <g key={i}>
              <animateTransform
                attributeName="transform"
                type="translate"
                from="0 0"
                to="0 0"
                dur="3s"
                repeatCount="indefinite"
              />
              <line 
                x1={x} y1={60 + Math.sin(phase) * 40} 
                x2={x} y2={140 - Math.sin(phase) * 40} 
                stroke="#6366f1" strokeWidth="4" opacity="0.6"
              />
              <circle cx={x} cy={60 + Math.sin(phase) * 40} r="6" fill="#f43f5e">
                 <animate attributeName="cy" values={`${60 + Math.sin(phase) * 40};${60 + Math.sin(phase + Math.PI) * 40};${60 + Math.sin(phase) * 40}`} dur="4s" repeatCount="indefinite" />
              </circle>
              <circle cx={x} cy={140 - Math.sin(phase) * 40} r="6" fill="#10b981">
                 <animate attributeName="cy" values={`${140 - Math.sin(phase) * 40};${140 - Math.sin(phase + Math.PI) * 40};${140 - Math.sin(phase) * 40}`} dur="4s" repeatCount="indefinite" />
              </circle>
            </g>
          );
        })}
      </svg>
      <div className="absolute bottom-4 left-4 text-white text-xs font-bold bg-black/40 px-2 py-1 rounded">
        A-T C-G: Livets Bokstäver
      </div>
    </div>
  );
};

const EarthVisual: React.FC = () => {
  return (
    <div className="w-full h-64 flex items-center justify-center bg-blue-950 rounded-xl overflow-hidden relative">
      <div className="relative w-32 h-32 rounded-full bg-blue-500 shadow-[0_0_50px_rgba(59,130,246,0.5)] overflow-hidden">
        <div className="absolute inset-0 opacity-40 bg-green-600 scale-110 translate-x-2 -translate-y-2 rounded-full blur-sm"></div>
        <div className="absolute inset-0 opacity-30 bg-white translate-x-4 translate-y-4 rounded-full blur-md"></div>
      </div>
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-48 h-48 border-2 border-white/10 rounded-full animate-pulse"></div>
      </div>
      <div className="absolute top-10 right-10 w-8 h-8 rounded-full bg-yellow-400 blur-sm animate-pulse"></div>
      <div className="absolute bottom-4 left-4 text-white text-xs font-bold bg-black/40 px-2 py-1 rounded">
        Den Beboeliga Zonen
      </div>
    </div>
  );
};

const CellVisual: React.FC = () => {
  return (
    <div className="w-full h-64 flex items-center justify-center bg-emerald-950 rounded-xl overflow-hidden relative">
      <div className="w-40 h-40 rounded-full border-4 border-emerald-400/50 relative flex items-center justify-center bg-emerald-900/40">
        <div className="w-24 h-4 bg-emerald-300/30 rounded-full animate-bounce"></div>
        <div className="absolute w-8 h-8 bg-yellow-400/20 rounded-full blur-sm"></div>
        <div className="absolute top-4 left-10 w-4 h-4 bg-blue-400/20 rounded-full"></div>
      </div>
      <div className="absolute bottom-4 left-4 text-white text-xs font-bold bg-black/40 px-2 py-1 rounded">
        Urcellen föds
      </div>
    </div>
  );
};

const EvolutionVisual: React.FC = () => {
  return (
    <div className="w-full h-64 flex items-center justify-center bg-slate-900 rounded-xl overflow-hidden relative p-4 space-x-4">
      <div className="flex flex-col items-center">
        <div className="w-12 h-12 bg-gray-600 rounded-full mb-2"></div>
        <span className="text-[10px] text-white">Enkel cell</span>
      </div>
      <div className="text-white text-2xl">→</div>
      <div className="flex flex-col items-center">
        <div className="w-16 h-16 bg-emerald-600 rounded-full mb-2 flex items-center justify-center">
          <div className="w-4 h-4 bg-emerald-300 rounded-full animate-ping"></div>
        </div>
        <span className="text-[10px] text-white">Fotosyntes</span>
      </div>
      <div className="text-white text-2xl">→</div>
      <div className="flex flex-col items-center">
        <div className="w-20 h-20 border-2 border-blue-400 rounded-full mb-2 flex items-center justify-center">
           <div className="w-8 h-8 bg-blue-600 rounded-full border-2 border-blue-300"></div>
        </div>
        <span className="text-[10px] text-white">Komplex cell</span>
      </div>
      <div className="absolute bottom-4 left-4 text-white text-xs font-bold bg-black/40 px-2 py-1 rounded">
        Från bakterie till dig
      </div>
    </div>
  );
};

const ComparisonVisual: React.FC = () => {
  return (
    <div className="w-full h-64 flex items-center justify-around bg-slate-100 rounded-xl overflow-hidden relative p-4">
      {/* Animal Cell */}
      <div className="flex flex-col items-center">
        <div className="w-32 h-32 rounded-[40%] bg-pink-100 border-2 border-pink-400 relative flex items-center justify-center shadow-inner">
          <div className="w-8 h-8 bg-pink-500 rounded-full border-2 border-pink-700"></div>
          <div className="absolute bottom-4 right-4 text-[8px] text-pink-700">Membran</div>
        </div>
        <span className="mt-2 font-bold text-pink-700 text-sm">Djurcell</span>
      </div>

      {/* VS Divider */}
      <div className="text-slate-400 font-black italic text-xl">VS</div>

      {/* Plant Cell */}
      <div className="flex flex-col items-center">
        <div className="w-32 h-32 rounded-lg bg-green-50 border-4 border-green-700 relative flex items-center justify-center shadow-md">
          {/* Cell wall hint */}
          <div className="absolute inset-0 border-2 border-green-300 m-1 rounded-sm"></div>
          {/* Nucleus */}
          <div className="w-8 h-8 bg-blue-600 rounded-full border-2 border-blue-300 z-10"></div>
          {/* Vacuole */}
          <div className="absolute top-2 right-2 w-12 h-16 bg-blue-200/60 rounded-xl border border-blue-300 flex items-center justify-center">
            <span className="text-[6px] text-blue-800 font-bold uppercase rotate-90">Vakuol</span>
          </div>
          {/* Chloroplasts */}
          <div className="absolute bottom-2 left-2 w-4 h-6 bg-emerald-500 rounded-full"></div>
          <div className="absolute bottom-6 left-6 w-4 h-6 bg-emerald-500 rounded-full rotate-45"></div>
          <div className="absolute bottom-2 right-4 text-[8px] text-green-800 font-bold">Vägg</div>
        </div>
        <span className="mt-2 font-bold text-green-700 text-sm">Växtcell</span>
      </div>

      <div className="absolute bottom-4 left-4 text-white text-xs font-bold bg-black/40 px-2 py-1 rounded">
        Likheter & Olikheter
      </div>
    </div>
  );
};

export const Visualizer: React.FC<VisualizerProps> = ({ type }) => {
  switch (type) {
    case 'dna': return <DNAVisual />;
    case 'earth': return <EarthVisual />;
    case 'cell': return <CellVisual />;
    case 'evolution': return <EvolutionVisual />;
    case 'comparison': return <ComparisonVisual />;
    default: return <DNAVisual />;
  }
};
