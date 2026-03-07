"use client";

import { useState, useRef, useEffect } from "react";
import { Zap } from "lucide-react";

export function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [raveMode, setRaveMode] = useState(false);
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Autoplay bloqueado", e));
      audioRef.current.muted = false;
    }
    setIsPlaying(!isPlaying);
  };

  const toggleRaveMode = () => {
    setRaveMode(!raveMode);
    if (!isPlaying && !raveMode) togglePlay(); // Liga a música junto se ativar o Rave
  };

  return (
    <>
      {/* 4. RAVE MODE (ESTROBO NA TELA INTEIRA) */}
      {raveMode && (
        <div className="fixed inset-0 z-[9998] pointer-events-none mix-blend-overlay opacity-30 animate-[ping_0.2s_infinite] bg-white"></div>
      )}

      <div className="fixed bottom-6 left-6 z-50 hidden md:flex items-center gap-0 border border-zinc-800 bg-black shadow-2xl">
        <audio 
          ref={audioRef} 
          src="/audio/set.mp3" 
          loop 
        />

        {/* Botão Play/Pause com Visualizador (Spectrum) */}
        <button 
          onClick={togglePlay}
          className="flex items-center gap-3 px-4 py-3 hover:bg-zinc-900 transition-colors border-r border-zinc-800 group"
          title="Play/Pause Set"
        >
          {isPlaying ? (
            <div className="flex gap-1 h-4 items-end">
              {/* Barras do Spectrum (alturas variadas animadas) */}
              <span className="w-1.5 bg-red-600 animate-[bounce_0.8s_infinite] h-2"></span>
              <span className="w-1.5 bg-red-600 animate-[bounce_1.2s_infinite] h-4"></span>
              <span className="w-1.5 bg-red-600 animate-[bounce_0.9s_infinite] h-1"></span>
              <span className="w-1.5 bg-red-600 animate-[bounce_1.5s_infinite] h-3"></span>
            </div>
          ) : (
            <div className="flex gap-1 h-4 items-end opacity-40">
              <span className="w-1.5 bg-zinc-500 h-1"></span>
              <span className="w-1.5 bg-zinc-500 h-1"></span>
              <span className="w-1.5 bg-zinc-500 h-1"></span>
              <span className="w-1.5 bg-zinc-500 h-1"></span>
            </div>
          )}
          <span className="font-mono text-xs uppercase tracking-widest text-zinc-400 group-hover:text-white">
            {isPlaying ? "ON_AIR" : "MUTED"}
          </span>
        </button>

        {/* Botão Rave Mode */}
        <button 
          onClick={toggleRaveMode}
          className={`px-4 py-3 font-mono text-xs font-bold tracking-widest uppercase transition-colors flex items-center gap-2 ${
            raveMode ? 'bg-red-600 text-white animate-pulse' : 'text-zinc-600 hover:text-red-500'
          }`}
          title="WARNING: Strobe Lights"
        >
          <Zap className="w-4 h-4" /> Rave
        </button>
      </div>
    </>
  );
}