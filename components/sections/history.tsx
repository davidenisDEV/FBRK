"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { MapPin, Calendar, Activity } from "lucide-react";
import { siteConfig } from "@/config/site-config"; 

// Fragmentos de vidro 3D para a seção History
const glassFragments = [
  { id: 1, w: 150, h: 180, top: '5%', left: '5%', rotate: 15, clip: 'polygon(0% 10%, 100% 0%, 90% 100%, 10% 90%)', speed: 9 },
  { id: 2, w: 220, h: 200, top: '25%', left: '85%', rotate: -25, clip: 'polygon(10% 0%, 100% 20%, 80% 100%, 0% 80%)', speed: 14 },
  { id: 3, w: 120, h: 140, top: '55%', left: '10%', rotate: 35, clip: 'polygon(20% 0%, 100% 10%, 90% 100%, 0% 90%)', speed: 11 },
  { id: 4, w: 180, h: 160, top: '80%', left: '75%', rotate: -15, clip: 'polygon(0% 20%, 100% 0%, 80% 100%, 10% 90%)', speed: 10 },
];

export function History() {
  const { history } = siteConfig;
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"] 
  });

  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  
  // Parallax para os vidros (Efeito de gravidade durante o Scroll)
  const yFallFast = useTransform(scrollYProgress, [0, 1], ["-10%", "80%"]);
  const yFallSlow = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section ref={containerRef} id="history" className="py-32 bg-black text-white relative overflow-hidden border-t border-red-900/30">
      
      {/* BACKGROUND: MALHA ONDULADA E DISTORCIDA (Substituindo o cinza) */}
      <div className="absolute inset-0 opacity-30 pointer-events-none z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="wavyMeshHistory">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="40" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <pattern id="linesHistory" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 0 20 L 40 20" fill="none" stroke="#dc2626" strokeWidth="0.5" />
            <path d="M 20 0 L 20 40" fill="none" stroke="#dc2626" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#linesHistory)" filter="url(#wavyMeshHistory)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
      </div>

      {/* FRAGMENTOS DE VIDRO CAINDO COM O SCROLL (PARALLAX) */}
      {glassFragments.map((frag, i) => (
        <motion.div
          key={frag.id}
          style={{
            width: frag.w, height: frag.h, left: frag.left, top: frag.top,
            clipPath: frag.clip,
            y: i % 2 === 0 ? yFallFast : yFallSlow, // Alterna a velocidade da queda baseado no scroll
          }}
          animate={{ rotateX: [0, 30, 0], rotateY: [0, -30, 0], rotateZ: [frag.rotate, frag.rotate + 15, frag.rotate] }}
          transition={{ duration: frag.speed, repeat: Infinity, ease: "easeInOut" }}
          className="absolute backdrop-blur-xl bg-white/[0.02] border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.03)] pointer-events-none z-0"
        />
      ))}

      {/* LINHA DO TEMPO RASTREADORA */}
      <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-1 bg-zinc-900 md:-translate-x-1/2 z-0">
        <motion.div 
          style={{ height: lineHeight }} 
          className="w-full bg-red-600 shadow-[0_0_20px_#dc2626] origin-top" 
        />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* CABEÇALHO */}
        <div className="flex flex-col items-center text-center mb-24 relative bg-zinc-950/80 backdrop-blur-sm p-8 border border-white/5 w-fit mx-auto shadow-[0_0_30px_rgba(0,0,0,0.8)]">
          <Activity className="w-8 h-8 text-red-600 mb-4 animate-pulse" />
          <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-none">
            {history.titlePart1} <br />
            <span className="text-zinc-600 text-transparent stroke-zinc-600" style={{ WebkitTextStroke: '1px #52525b' }}>{history.titlePart2}</span>
          </h2>
          <p className="text-zinc-400 max-w-lg font-mono text-sm">
            <span className="text-red-500">&gt;&gt;</span> {history.subtitle}
          </p>
        </div>

        {/* LOOP DINÂMICO PARA AS EDIÇÕES PASSADAS */}
        {history.editions.map((edition, index) => {
          const isEven = index % 2 === 0;

          return (
            <div key={index} className="grid md:grid-cols-2 gap-8 md:gap-16 mb-32 items-center relative">
              {/* Bolinha na linha do tempo */}
              <div className="absolute left-0 md:left-1/2 w-4 h-4 bg-black border-4 border-red-600 rounded-full md:-translate-x-1/2 z-20 shadow-[0_0_15px_#dc2626]"></div>

              {/* IMAGEM DO EVENTO */}
              <motion.div 
                initial={{ opacity: 0, x: isEven ? -50 : 50 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                transition={{ duration: 0.8 }}
                className={`pl-10 md:pl-0 relative group border border-white/10 p-2 bg-zinc-950/60 backdrop-blur-md ${isEven ? 'order-1' : 'order-1 md:order-2'}`}
              >
                <div className="absolute -inset-4 bg-red-600/10 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
                <div className="relative overflow-hidden aspect-video">
                  <img 
                    src={edition.image} 
                    alt={edition.highlight} 
                    className="w-full h-full object-cover grayscale contrast-125 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  />
                </div>
                <div className={`absolute top-6 bg-black border border-zinc-800 flex items-center gap-2 px-3 py-1 shadow-lg ${isEven ? 'left-6' : 'right-6'}`}>
                  <Calendar className="w-3 h-3 text-red-500" />
                  <span className="text-xs font-mono font-bold tracking-widest text-zinc-300">{edition.date}</span>
                </div>
              </motion.div>
              
              {/* TEXTOS DO EVENTO */}
              <motion.div 
                initial={{ opacity: 0, x: isEven ? 50 : -50 }} 
                whileInView={{ opacity: 1, x: 0 }} 
                transition={{ duration: 0.8 }} 
                className={`pl-10 md:pl-0 space-y-6 ${isEven ? 'order-2' : 'order-2 md:order-1 md:text-right flex flex-col md:items-end'}`}
              >
                <h3 className="text-4xl font-black uppercase text-white tracking-tight">
                  {edition.title}<br/>
                  <span className="text-red-600">{edition.highlight}</span>
                </h3>
                <p className={`text-zinc-400 leading-relaxed font-mono text-sm ${isEven ? '' : 'md:text-right'}`}>
                  {edition.description}
                </p>
                <div className="flex items-center gap-2 text-red-500 text-sm font-bold uppercase tracking-widest bg-red-950/20 w-fit px-4 py-2 border border-red-900/30">
                  <MapPin className="w-4 h-4 shrink-0" /> {edition.location}
                </div>
              </motion.div>
            </div>
          );
        })}

      </div>
    </section>
  );
}