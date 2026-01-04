
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { SECTIONS } from './constants';
import { Visualizer } from './components/Visualizer';
import { speakText } from './services/geminiService';

const App: React.FC = () => {
  const [activeSectionIndex, setActiveSectionIndex] = useState(0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const activeSourceRef = useRef<AudioBufferSourceNode | null>(null);

  const activeSection = SECTIONS[activeSectionIndex];

  useEffect(() => {
    // Lazy init audio context on first user interaction if needed, 
    // but we'll try to create it and resume on play click.
    if (!audioContextRef.current) {
      audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)();
    }
  }, []);

  const stopSpeaking = useCallback(() => {
    if (activeSourceRef.current) {
      try {
        activeSourceRef.current.stop();
      } catch (e) {}
      activeSourceRef.current = null;
    }
    setIsSpeaking(false);
  }, []);

  const handleSpeak = async () => {
    if (isSpeaking) {
      stopSpeaking();
      return;
    }

    if (audioContextRef.current) {
      if (audioContextRef.current.state === 'suspended') {
        await audioContextRef.current.resume();
      }
      
      setIsSpeaking(true);
      const source = await speakText(activeSection.content, audioContextRef.current);
      if (source) {
        activeSourceRef.current = source;
        source.onended = () => {
          setIsSpeaking(false);
          activeSourceRef.current = null;
        };
      } else {
        setIsSpeaking(false);
      }
    }
  };

  const handleNext = () => {
    stopSpeaking();
    setActiveSectionIndex((prev) => Math.min(prev + 1, SECTIONS.length - 1));
  };

  const handlePrev = () => {
    stopSpeaking();
    setActiveSectionIndex((prev) => Math.max(prev - 1, 0));
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center p-4 md:p-8">
      {/* Header */}
      <header className="w-full max-w-4xl mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-indigo-900 tracking-tight">Livets Kod</h1>
          <p className="text-indigo-600 font-medium">Biologi för åk 7</p>
        </div>
        <div className="hidden md:block">
           <span className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-semibold">
             Lektion 1: DNA & Evolution
           </span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-5 gap-8 bg-white rounded-3xl shadow-xl shadow-indigo-100 p-6 md:p-10 border border-indigo-50">
        
        {/* Navigation Sidebar (Mobile: Scrollable Pills) */}
        <nav className="lg:col-span-1 flex lg:flex-col overflow-x-auto lg:overflow-x-visible pb-4 lg:pb-0 gap-2 border-b lg:border-b-0 lg:border-r border-indigo-100 pr-0 lg:pr-6 mb-6 lg:mb-0 scrollbar-hide">
          {SECTIONS.map((section, idx) => (
            <button
              key={section.id}
              onClick={() => {
                stopSpeaking();
                setActiveSectionIndex(idx);
              }}
              className={`whitespace-nowrap px-4 py-2 rounded-xl text-sm font-semibold transition-all ${
                activeSectionIndex === idx
                  ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200'
                  : 'text-indigo-400 hover:bg-indigo-50 hover:text-indigo-700'
              }`}
            >
              {section.shortTitle}
            </button>
          ))}
        </nav>

        {/* Content Section */}
        <section className="lg:col-span-4 flex flex-col">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-slate-800 mb-4">{activeSection.title}</h2>
            <div className="prose prose-indigo max-w-none">
              <p className="text-slate-600 text-lg leading-relaxed">
                {activeSection.content}
              </p>
            </div>
          </div>

          {/* Visual Interaction */}
          <div className="mt-auto">
            <Visualizer type={activeSection.visualType} />
            
            <div className="mt-8 flex items-center justify-between gap-4">
              <div className="flex gap-2">
                <button
                  onClick={handlePrev}
                  disabled={activeSectionIndex === 0}
                  className="px-6 py-2 rounded-xl bg-slate-100 text-slate-600 font-bold hover:bg-slate-200 disabled:opacity-30 transition-all"
                >
                  Bakåt
                </button>
                <button
                  onClick={handleNext}
                  disabled={activeSectionIndex === SECTIONS.length - 1}
                  className="px-6 py-2 rounded-xl bg-indigo-600 text-white font-bold hover:bg-indigo-700 disabled:opacity-30 transition-all"
                >
                  Nästa
                </button>
              </div>

              {/* Voice Button */}
              <button
                onClick={handleSpeak}
                className={`flex items-center gap-2 px-5 py-3 rounded-full font-bold transition-all ${
                  isSpeaking 
                    ? 'bg-red-100 text-red-600 hover:bg-red-200' 
                    : 'bg-indigo-100 text-indigo-700 hover:bg-indigo-200'
                }`}
              >
                {isSpeaking ? (
                  <>
                    <svg className="w-5 h-5 animate-pulse" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                    Stoppa röst
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>
                    Lyssna
                  </>
                )}
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Info */}
      <footer className="w-full max-w-4xl mt-12 text-center text-slate-400 text-sm">
        <p>Visste du? Ditt DNA är till 99,9% identiskt med alla andra människors.</p>
        <p className="mt-2">Interaktivt läromedel skapat med Gemini API</p>
      </footer>

      {/* Styles for scrollbar hiding */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar { display: none; }
        .scrollbar-hide { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
};

export default App;
