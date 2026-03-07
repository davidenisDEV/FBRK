"use client";

import { useState, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Ticket, Check, X, ArrowRight, Zap, Loader2 } from "lucide-react";
import { siteConfig } from "@/config/site-config";

// --- FRAGMENTOS DE VIDRO ---
const glassFragments = [
  { id: 1, w: 140, h: 160, top: '5%', left: '8%', rotate: 15, clip: 'polygon(0% 10%, 100% 0%, 90% 100%, 10% 90%)', speed: 9 },
  { id: 2, w: 200, h: 180, top: '40%', left: '85%', rotate: -25, clip: 'polygon(10% 0%, 100% 20%, 80% 100%, 0% 80%)', speed: 14 },
  { id: 3, w: 100, h: 120, top: '70%', left: '15%', rotate: 35, clip: 'polygon(20% 0%, 100% 10%, 90% 100%, 0% 90%)', speed: 11 },
  { id: 4, w: 160, h: 140, top: '85%', left: '70%', rotate: -15, clip: 'polygon(0% 20%, 100% 0%, 80% 100%, 10% 90%)', speed: 10 },
];

// --- SUB-COMPONENTE: CÓDIGO DE BARRAS GLITCH ---
function Barcode() {
  return (
    <div className="flex h-12 md:h-full w-full md:w-12 md:flex-col gap-[2px] opacity-30 group-hover:opacity-100 transition-opacity duration-500 overflow-hidden">
      {[...Array(30)].map((_, i) => (
        <div 
          key={i} 
          className={`bg-white group-hover:bg-red-600 transition-colors ${i % 3 === 0 ? 'w-2 md:w-full md:h-2' : 'w-1 md:w-full md:h-1'}`}
          style={{ animation: `pulse 1.5s infinite ${Math.random() * 2}s` }}
        />
      ))}
    </div>
  );
}

// --- SUB-COMPONENTE: CARD DO INGRESSO ---
function TicketCard({ batch, index }: { batch: any, index: number }) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isAuthenticating, setIsAuthenticating] = useState(false);

  const isSoldOut = batch.status === "SOLD_OUT";
  const isSellingFast = batch.status === "SELLING_FAST";
  const isVIP = batch.name.includes("VIP") || batch.name.includes("BACKSTAGE");

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isVIP || isSoldOut) return;
    const rect = e.currentTarget.getBoundingClientRect();
    setMousePos({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const handleBuy = () => {
    if (isSoldOut) return;
    setIsAuthenticating(true);
    setTimeout(() => {
      window.open(batch.link, "_blank");
      setIsAuthenticating(false);
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2 }}
      onMouseMove={handleMouseMove}
      className={`group relative flex flex-col md:flex-row bg-zinc-950 border transition-all duration-300 z-10 ${
        isVIP && !isSoldOut ? "border-red-600/50 shadow-[0_0_30px_rgba(220,38,38,0.15)]" : "border-zinc-800 hover:border-zinc-600"
      } ${isSoldOut ? "opacity-60 grayscale cursor-not-allowed" : "hover:-translate-y-2"}`}
    >
      {/* INGRESSO CORROMPIDO (SOLD OUT) */}
      {isSoldOut && (
        <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none overflow-hidden">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-40 mix-blend-overlay"></div>
          <div className="border-4 border-red-600 text-red-600 bg-black/80 backdrop-blur-sm px-8 py-3 text-4xl md:text-5xl font-black uppercase tracking-[0.2em] -rotate-12 shadow-[0_0_20px_#dc2626]">
            [ ACCESS DENIED ]
          </div>
        </div>
      )}

      {/* EFEITO HOLOGRÁFICO NO VIP */}
      {isVIP && !isSoldOut && (
        <div 
          className="pointer-events-none absolute inset-0 z-20 mix-blend-color-dodge opacity-60 transition-opacity duration-300"
          style={{
            background: `radial-gradient(circle at ${mousePos.x}px ${mousePos.y}px, rgba(255,255,255,0.8) 0%, rgba(220,38,38,0.4) 20%, rgba(255,0,0,0.1) 40%, transparent 60%)`
          }}
        />
      )}

      <div className={`p-8 md:p-10 flex-1 relative z-10 ${isSoldOut ? 'line-through decoration-red-600/50 decoration-2' : ''}`}>
        <div className="flex items-center gap-3 mb-6">
          {isSoldOut ? (
            <span className="bg-zinc-800 text-zinc-500 text-[10px] font-bold px-3 py-1 uppercase tracking-widest border border-zinc-700">Esgotado</span>
          ) : isSellingFast ? (
            <span className="bg-red-600/20 text-red-500 text-[10px] font-bold px-3 py-1 uppercase tracking-widest border border-red-600/30 flex items-center gap-2 animate-pulse">
              <Zap className="w-3 h-3" /> Alta Demanda
            </span>
          ) : isVIP && (
            <span className="bg-yellow-500/10 text-yellow-500 text-[10px] font-bold px-3 py-1 uppercase tracking-widest border border-yellow-500/30">Exclusive</span>
          )}
        </div>

        <h3 className="text-2xl md:text-4xl font-black text-white uppercase tracking-tighter mb-6">{batch.name}</h3>

        <ul className="space-y-3 mb-8">
          {batch.features.map((feature: string, idx: number) => (
            <li key={idx} className="flex items-center gap-3 text-sm md:text-base font-mono text-zinc-400">
              <Check className={`w-4 h-4 shrink-0 ${isVIP ? 'text-red-500' : 'text-zinc-600'}`} /> {feature}
            </li>
          ))}
        </ul>

        {isSellingFast && !isSoldOut && (
          <div className="mt-8 border border-red-900/30 bg-red-950/10 p-4">
            <div className="flex justify-between font-mono text-[10px] uppercase text-red-500 mb-2 font-bold">
              <span className="animate-pulse">&gt; CRITICAL_STOCK_LEVEL</span>
              <span>{Math.round((batch.stockRemaining / 100) * 100)}% CLAIMED</span>
            </div>
            <div className="w-full bg-zinc-900 h-1.5 mb-2 overflow-hidden">
              <div className="bg-red-600 h-full w-[85%]"></div>
            </div>
            <p className="text-xs font-mono text-white tracking-widest">
              APENAS [ <span className="text-red-500 font-bold text-base">{batch.stockRemaining}</span> ] ACESSOS RESTANTES...
            </p>
          </div>
        )}
      </div>

      <div className="relative flex md:flex-col justify-center items-center">
        <div className="hidden md:block absolute -top-4 w-8 h-8 bg-black rounded-full z-20 shadow-inner"></div>
        <div className="hidden md:block h-full border-l-4 border-dashed border-zinc-800 group-hover:border-red-900/50 transition-colors"></div>
        <div className="hidden md:block absolute -bottom-4 w-8 h-8 bg-black rounded-full z-20 shadow-inner"></div>
        <div className="md:hidden absolute -left-4 w-8 h-8 bg-black rounded-full z-20 shadow-inner"></div>
        <div className="md:hidden w-full border-t-4 border-dashed border-zinc-800"></div>
        <div className="md:hidden absolute -right-4 w-8 h-8 bg-black rounded-full z-20 shadow-inner"></div>
      </div>

      <div className="p-8 md:p-10 w-full md:w-72 flex flex-col md:flex-row items-center justify-between md:justify-center relative z-10 bg-zinc-900/20">
        <div className="flex flex-col items-center w-full">
          <div className="text-4xl md:text-5xl font-black text-white tracking-tighter mb-6 w-full text-center">{batch.price}</div>
          
          <button 
            onClick={handleBuy}
            disabled={isSoldOut || isAuthenticating}
            className={`relative w-full overflow-hidden flex items-center justify-center gap-2 px-6 py-4 font-black uppercase tracking-widest transition-all ${
              isSoldOut ? "bg-zinc-900 text-zinc-700" : isAuthenticating ? "bg-red-600 text-black cursor-wait" : "bg-white text-black hover:bg-red-600 hover:text-white border border-transparent hover:border-red-500"
            }`}
          >
            {isSoldOut ? "Indisponível" : isAuthenticating ? (
              <><Loader2 className="w-5 h-5 animate-spin" /><span className="text-xs">Autenticando...</span><span className="absolute bottom-0 left-0 h-1 bg-black animate-[pulse_1s_ease-in-out_infinite] w-full"></span></>
            ) : (
              <><Ticket className="w-5 h-5" /> Adquirir</>
            )}
          </button>
        </div>
        <div className="mt-8 md:mt-0 md:ml-6 md:h-full flex items-center justify-center"><Barcode /></div>
      </div>
    </motion.div>
  );
}

// --- COMPONENTE PRINCIPAL ---
export function Tickets() {
  const { tickets } = siteConfig;
  const containerRef = useRef<HTMLElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"] 
  });

  const yFallFast = useTransform(scrollYProgress, [0, 1], ["-10%", "80%"]);
  const yFallSlow = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section ref={containerRef} id="tickets" className="py-32 bg-black text-white border-b border-red-900/20 relative overflow-hidden">
      
      {/* BACKGROUND: MALHA ONDULADA E DISTORCIDA */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="wavyMeshTickets">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="40" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <pattern id="linesTickets" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 0 20 L 40 20" fill="none" stroke="#dc2626" strokeWidth="0.5" />
            <path d="M 20 0 L 20 40" fill="none" stroke="#dc2626" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#linesTickets)" filter="url(#wavyMeshTickets)" />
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

      <div className="container mx-auto px-6 relative z-10 max-w-5xl">
        <div className="text-center mb-20 bg-zinc-950/80 backdrop-blur-sm p-8 border border-white/5 w-fit mx-auto shadow-[0_0_30px_rgba(0,0,0,0.8)]">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4 text-transparent stroke-white" style={{ WebkitTextStroke: '1px #ffffff' }}>
            Autorização <br />
            <span className="text-white drop-shadow-[0_0_20px_rgba(220,38,38,0.5)]">De Acesso</span>
          </h2>
          <p className="text-zinc-500 font-mono text-sm max-w-xl mx-auto uppercase tracking-widest">
            A capacidade do Hangar é estritamente limitada. Escolha o seu nível de credencial.
          </p>
        </div>

        {/* Renderização Dinâmica dos Lotes */}
        <div className="flex flex-col gap-8 md:gap-12">
          {tickets.map((batch, index) => (
            <TicketCard key={batch.id} batch={batch} index={index} />
          ))}
        </div>
        
        <div className="mt-16 text-center border-t border-zinc-900 pt-8">
          <p className="text-zinc-600 font-mono text-[10px] uppercase tracking-widest">
            &gt; Transação 100% segura. Os ingressos são nominais e transferíveis apenas via plataforma oficial.
            Evite cambistas. Sujeito à virada de lote sem aviso prévio.
          </p>
        </div>
      </div>
    </section>
  );
}