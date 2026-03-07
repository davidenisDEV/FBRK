"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, Navigation, AlertTriangle, Car, Map as MapIcon, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site-config"; 

// --- CONFIGURAÇÃO DOS FRAGMENTOS DE VIDRO 3D ---
const glassFragments = [
  { id: 1, w: 150, h: 180, top: '10%', left: '5%', rotate: 15, clip: 'polygon(0% 10%, 100% 0%, 90% 100%, 10% 90%)', speed: 9 },
  { id: 2, w: 220, h: 200, top: '40%', left: '85%', rotate: -25, clip: 'polygon(10% 0%, 100% 20%, 80% 100%, 0% 80%)', speed: 14 },
  { id: 3, w: 120, h: 140, top: '75%', left: '10%', rotate: 35, clip: 'polygon(20% 0%, 100% 10%, 90% 100%, 0% 90%)', speed: 11 },
  { id: 4, w: 180, h: 160, top: '80%', left: '75%', rotate: -15, clip: 'polygon(0% 20%, 100% 0%, 80% 100%, 10% 90%)', speed: 10 },
];

function ScrambleText({ text }: { text: string }) {
  const [displayText, setDisplayText] = useState("");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  useEffect(() => {
    if (!isInView) {
      setDisplayText("!#@%*&$%_??");
      return;
    }
    
    let iteration = 0;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    const interval = setInterval(() => {
      setDisplayText(text.split("").map((letter, index) => {
        if (index < iteration) return letter;
        return chars[Math.floor(Math.random() * chars.length)];
      }).join(""));

      if (iteration >= text.length) clearInterval(interval);
      iteration += 1 / 3; 
    }, 30);

    return () => clearInterval(interval);
  }, [isInView, text]);

  return <span ref={ref} className="font-mono">{displayText}</span>;
}

export function Location() {
  const { location } = siteConfig; 

  return (
    <section id="locations" className="relative py-32 bg-black overflow-hidden border-t border-zinc-900">
      
      {/* BACKGROUND: MALHA ONDULADA (WAVY MESH) */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="wavyMesh">
            <feTurbulence type="fractalNoise" baseFrequency="0.01" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="50" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <pattern id="lines" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 0 20 L 40 20" fill="none" stroke="#dc2626" strokeWidth="0.5" />
            <path d="M 20 0 L 20 40" fill="none" stroke="#dc2626" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#lines)" filter="url(#wavyMesh)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
      </div>

      {/* --- FRAGMENTOS DE VIDRO QUEBRADO 3D --- */}
      {glassFragments.map((frag) => (
        <motion.div
          key={frag.id}
          animate={{ y: [0, -30, 0], rotateX: [0, 15, 0], rotateY: [0, -15, 0] }}
          transition={{ duration: frag.speed, repeat: Infinity, ease: "easeInOut" }}
          className="absolute backdrop-blur-md bg-white/[0.02] border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.05)] pointer-events-none z-0"
          style={{
            width: frag.w, height: frag.h, top: frag.top, left: frag.left,
            clipPath: frag.clip, transform: `rotate(${frag.rotate}deg)`
          }}
        />
      ))}

      <div className="container mx-auto px-6 relative z-10 max-w-6xl">
        
        {/* CONTAINER PRINCIPAL: GLASSMORPHISM BRUTALISTA */}
        <div className="border border-white/10 bg-zinc-950/40 backdrop-blur-2xl shadow-[0_0_50px_rgba(0,0,0,0.8)] relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/5 blur-[100px] pointer-events-none"></div>

          <div className="grid md:grid-cols-2 relative z-10">
            <div className="p-8 md:p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-white/10">
              <div className="flex items-center gap-2 text-yellow-500 mb-6 font-mono text-xs tracking-widest bg-yellow-500/10 w-fit px-3 py-1 border border-yellow-500/20">
                <AlertTriangle className="w-3 h-3" /> {location.zone}
              </div>
              
              <h2 className="text-5xl md:text-6xl font-black text-white uppercase leading-[0.9] mb-6 drop-shadow-md">
                {location.titlePart1} <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-900">{location.titlePart2}</span>.
              </h2>
              
              <p className="text-zinc-300 text-base md:text-lg leading-relaxed mb-8 border-l-2 border-red-600 pl-4 drop-shadow-sm">
                {location.description}
              </p>

              <div className="space-y-4 font-mono text-xs md:text-sm text-zinc-400 bg-black/50 p-4 border border-white/5">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-red-500 shrink-0" />
                  <ScrambleText text={location.addressDecoded} />
                </div>
                <div className="flex items-center gap-3">
                  <Navigation className="w-4 h-4 text-red-500 shrink-0" />
                  <ScrambleText text={location.coordsDecoded} />
                </div>
              </div>
            </div>

            <div className="relative h-[350px] md:h-auto bg-black group overflow-hidden">
              <iframe 
                src={location.mapIframeUrl}
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: "invert(100%) hue-rotate(180deg) contrast(120%) grayscale(50%)" }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-60 group-hover:opacity-100 transition-opacity duration-700"
              ></iframe>
              <div className="absolute inset-0 pointer-events-none border-[0.5px] border-red-500/10 bg-[linear-gradient(45deg,transparent_25%,rgba(255,0,0,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:4px_4px]"></div>
              <div className="absolute top-4 right-4 bg-red-600 px-3 py-1 text-[10px] font-black text-black uppercase tracking-widest animate-pulse shadow-lg">
                ● Live Tracking
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-white/10 relative z-10">
            <a 
              href={location.uberLink} 
              target="_blank" rel="noreferrer"
              className="flex items-center justify-center gap-4 py-8 bg-zinc-950/80 hover:bg-white hover:text-black text-white transition-all duration-300 group border-b md:border-b-0 border-white/10 md:border-r"
            >
              <Car className="w-6 h-6 text-zinc-500 group-hover:text-black transition-colors" />
              <div className="flex flex-col items-start">
                <span className="font-black uppercase tracking-wider text-sm">Ir de Uber</span>
                <span className="text-[10px] font-mono text-zinc-500 group-hover:text-zinc-800">Destino Configurado</span>
              </div>
              <ArrowUpRight className="w-5 h-5 ml-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
            </a>

            <a 
              href={location.wazeLink} 
              target="_blank" rel="noreferrer"
              className="flex items-center justify-center gap-4 py-8 bg-black/80 hover:bg-red-600 hover:text-white text-zinc-300 transition-all duration-300 group"
            >
              <MapIcon className="w-6 h-6 text-zinc-500 group-hover:text-white transition-colors" />
              <div className="flex flex-col items-start">
                <span className="font-black uppercase tracking-wider text-sm">Abrir no Waze</span>
                <span className="text-[10px] font-mono text-zinc-600 group-hover:text-red-200">Navegação GPS</span>
              </div>
              <ArrowUpRight className="w-5 h-5 ml-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all" />
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}