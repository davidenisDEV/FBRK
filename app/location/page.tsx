"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/config/site-config";
import { Location } from "@/components/sections/Location";
import { MapPinOff, Radar } from "lucide-react";

export default function LocationPage() {
  const [isLocked, setIsLocked] = useState(true);
  const [isChecking, setIsChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const target = new Date(siteConfig.hero.targetDate).getTime();
    const now = new Date().getTime();
    
    if (now >= target) {
      setIsLocked(false);
    }
    setIsChecking(false);
  }, []);

  if (isChecking) {
    return <div className="min-h-screen bg-black flex items-center justify-center font-mono text-red-600 animate-pulse text-xs tracking-widest">DECRYPTING_COORDS...</div>;
  }

  // TELA DE BLOQUEIO PARA LOCALIZAÇÃO
  if (isLocked) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden text-center px-6">
        {/* Radar Falso no Fundo */}
        <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
           <div className="w-[800px] h-[800px] border border-red-500 rounded-full"></div>
           <div className="absolute w-[600px] h-[600px] border border-red-500 rounded-full"></div>
           <div className="absolute w-[400px] h-[400px] border border-red-500 rounded-full"></div>
        </div>

        <div className="relative z-10 flex flex-col items-center border border-zinc-800 bg-zinc-950 p-12 backdrop-blur-sm">
          <MapPinOff className="w-16 h-16 text-zinc-500 mb-6" />
          <h1 className="text-3xl md:text-5xl font-black text-white uppercase tracking-[0.2em] mb-4">
            Coordenadas <span className="text-zinc-600">Ocultas</span>
          </h1>
          <p className="text-zinc-400 font-mono text-sm max-w-md mb-8 leading-relaxed">
            [ SYS.GPS_OFFLINE ] <br />
            A localização exata da FABRIKA é restrita. O mapa e as coordenadas só serão desencriptados quando as vendas oficiais iniciarem.
          </p>
          <button 
            onClick={() => router.push('/')}
            className="flex items-center gap-2 border border-zinc-600 text-zinc-400 px-8 py-4 hover:border-white hover:text-white transition-colors duration-300 font-black uppercase tracking-widest text-xs"
          >
            <Radar className="w-4 h-4" /> Voltar ao Radar
          </button>
        </div>
      </div>
    );
  }

  return (
    <main className="bg-black min-h-screen pt-20">
      <Location />
    </main>
  );
}