"use client";

import { useState, useEffect, useRef } from "react";
import { Plus, Minus, Terminal, Database } from "lucide-react";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { siteConfig } from "@/config/site-config";

// --- FRAGMENTOS DE VIDRO ---
const glassFragments = [
  { id: 1, w: 140, h: 160, top: '5%', left: '10%', rotate: 15, clip: 'polygon(0% 10%, 100% 0%, 90% 100%, 10% 90%)', speed: 9 },
  { id: 2, w: 200, h: 180, top: '35%', left: '80%', rotate: -25, clip: 'polygon(10% 0%, 100% 20%, 80% 100%, 0% 80%)', speed: 14 },
  { id: 3, w: 100, h: 120, top: '65%', left: '15%', rotate: 35, clip: 'polygon(20% 0%, 100% 10%, 90% 100%, 0% 90%)', speed: 11 },
  { id: 4, w: 160, h: 140, top: '80%', left: '75%', rotate: -15, clip: 'polygon(0% 20%, 100% 0%, 80% 100%, 10% 90%)', speed: 10 },
];

// --- SUB-COMPONENTE DE DECODIFICAÇÃO RÁPIDA ---
function FastScrambleText({ text, isActive }: { text: string, isActive: boolean }) {
  const [displayText, setDisplayText] = useState("");

  useEffect(() => {
    if (!isActive) {
      setDisplayText("");
      return;
    }
    
    let iteration = 0;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+";
    const totalTime = 400; 
    const intervalTime = 20; 
    const steps = totalTime / intervalTime;
    const stepSize = text.length / steps;

    const interval = setInterval(() => {
      setDisplayText(text.split("").map((letter, index) => {
        if (index < iteration) return letter;
        if (letter === " ") return " ";
        return chars[Math.floor(Math.random() * chars.length)];
      }).join(""));

      if (iteration >= text.length) {
        clearInterval(interval);
        setDisplayText(text); 
      }
      iteration += stepSize;
    }, intervalTime);

    return () => clearInterval(interval);
  }, [isActive, text]);

  return <>{displayText}</>;
}

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { faq } = siteConfig; 
  
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"] 
  });

  const yFallFast = useTransform(scrollYProgress, [0, 1], ["-10%", "80%"]);
  const yFallSlow = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section ref={containerRef} id="faq" className="py-32 bg-black border-t border-zinc-900 relative overflow-hidden">
      
      {/* BACKGROUND: MALHA ONDULADA E DISTORCIDA */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="wavyMeshFAQ">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="40" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <pattern id="linesFAQ" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 0 20 L 40 20" fill="none" stroke="#dc2626" strokeWidth="0.5" />
            <path d="M 20 0 L 20 40" fill="none" stroke="#dc2626" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#linesFAQ)" filter="url(#wavyMeshFAQ)" />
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
            y: i % 2 === 0 ? yFallFast : yFallSlow,
          }}
          animate={{ rotateX: [0, 30, 0], rotateY: [0, -30, 0], rotateZ: [frag.rotate, frag.rotate + 15, frag.rotate] }}
          transition={{ duration: frag.speed, repeat: Infinity, ease: "easeInOut" }}
          className="absolute backdrop-blur-xl bg-white/[0.02] border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.03)] pointer-events-none z-0"
        />
      ))}

      <div className="container mx-auto px-6 max-w-4xl relative z-10">
        
        {/* Cabeçalho do FAQ tipo Terminal */}
        <div className="mb-16 border-b border-zinc-800 pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6 bg-zinc-950/80 backdrop-blur-sm p-6 shadow-2xl">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-5 h-5 text-red-600 animate-pulse" />
              <span className="font-mono text-xs text-red-500 tracking-[0.3em] uppercase">Base de Conhecimento</span>
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
              Protocolos <br/> <span className="text-zinc-600">De Acesso</span>
            </h2>
          </div>
          <p className="text-zinc-500 font-mono text-xs tracking-widest uppercase md:text-right max-w-xs">
            Leitura obrigatória antes de adquirir credenciais. O desconhecimento não isenta regras.
          </p>
        </div>

        {/* Lista de Perguntas */}
        <div className="space-y-4">
          {faq.map((item, index) => {
            const isOpen = activeIndex === index;

            return (
              <div 
                key={index} 
                className={`relative bg-zinc-950/80 backdrop-blur-md transition-all cursor-pointer group overflow-hidden ${
                  isOpen 
                  ? "border border-zinc-800 border-l-[6px] border-l-red-600 shadow-[inset_10px_0_20px_rgba(220,38,38,0.05)]" 
                  : "border border-zinc-800 border-l-[6px] border-l-transparent hover:border-zinc-700"
                }`}
                onClick={() => setActiveIndex(isOpen ? null : index)}
              >
                {!isOpen && (
                  <div className="absolute right-8 top-1/2 -translate-y-1/2 text-[3rem] md:text-[5rem] font-black text-white/[0.02] uppercase tracking-widest pointer-events-none select-none z-0">
                    ENCRYPTED
                  </div>
                )}

                <div className="relative z-10 w-full flex flex-col md:flex-row md:items-center justify-between p-6 md:p-8 text-left gap-6">
                  
                  <div className="flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
                    <span className={`font-mono text-xl md:text-2xl font-bold transition-colors ${isOpen ? "text-red-500" : "text-zinc-700"}`}>
                      [ {(index + 1).toString().padStart(2, '0')} ]
                    </span>
                    
                    <div className="flex flex-col gap-2">
                      <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest flex items-center gap-2">
                        <Terminal className="w-3 h-3 text-red-600" /> {item.tag}
                      </span>
                      <span className={`font-black text-lg md:text-xl uppercase tracking-tight transition-colors ${isOpen ? "text-white" : "text-zinc-300"}`}>
                        {item.question}
                      </span>
                    </div>
                  </div>

                  {isOpen ? (
                    <Minus className="text-red-600 shrink-0 w-6 h-6 md:w-8 md:h-8" />
                  ) : (
                    <Plus className="text-zinc-700 shrink-0 w-6 h-6 md:w-8 md:h-8 group-hover:text-red-500 transition-colors" />
                  )}
                </div>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 md:px-8 pb-8 pt-4 text-zinc-400 font-mono text-sm md:text-base leading-relaxed border-t border-zinc-900 bg-black/40">
                        <span className="text-red-600 mr-2 font-bold animate-pulse">&gt;_</span> 
                        <FastScrambleText text={item.answer} isActive={isOpen} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center border-t border-zinc-900 pt-8 bg-zinc-950/80 backdrop-blur-sm p-4">
           <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest mb-4">
              [ EXCEPTION_DETECTED: Dúvida não mapeada no banco de dados? ]
           </p>
           <a 
              href={`https://wa.me/${siteConfig.business.whatsapp}`} 
              target="_blank" 
              rel="noreferrer"
              className="inline-block text-red-500 hover:text-white font-black uppercase text-sm border-b border-red-500/30 hover:border-white transition-colors"
           >
              CONTATAR SUPORTE TÁTICO
           </a>
        </div>

      </div>
    </section>
  );
}