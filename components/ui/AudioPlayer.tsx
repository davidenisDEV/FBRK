"use client";

import { useState, useRef, useEffect } from "react";
import { Volume2, VolumeX, Play, Pause } from "lucide-react";

export function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true); // Começa mutado para não bloquear
  const audioRef = useRef<HTMLAudioElement>(null);

  const togglePlay = () => {
    if (!audioRef.current) return;
    
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.log("Autoplay bloqueado", e));
      setIsMuted(false); // Ao clicar em play, desmuta
      audioRef.current.muted = false;
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50 hidden md:flex items-center gap-4">
      <audio 
        ref={audioRef} 
        src="/audio/set.mp3" // Certifique-se de colocar o arquivo aqui
        loop 
        muted={isMuted}
      />

      <button 
        onClick={togglePlay}
        className="flex items-center gap-3 bg-black border border-zinc-800 px-4 py-2 hover:border-red-600 transition-all group"
      >
        {isPlaying ? (
          <div className="flex gap-1 h-4 items-end">
            <span className="w-1 bg-red-600 animate-[bounce_1s_infinite] h-2"></span>
            <span className="w-1 bg-red-600 animate-[bounce_1.2s_infinite] h-4"></span>
            <span className="w-1 bg-red-600 animate-[bounce_0.8s_infinite] h-3"></span>
          </div>
        ) : (
          <Play className="w-4 h-4 text-zinc-500 group-hover:text-white" />
        )}
        
        <span className="font-mono text-xs font-bold text-zinc-400 group-hover:text-white uppercase tracking-widest">
          {isPlaying ? "LIVE SET [ON]" : "PLAY SET"}
        </span>
      </button>
    </div>
  );
}