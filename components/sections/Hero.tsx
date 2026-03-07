"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useSpring, useTransform, useMotionValue } from "framer-motion";
import { siteConfig } from "@/config/site-config";
import { Crosshair, LockOpen } from "lucide-react";

// Fragmentos de vidro quebrado flutuantes
const glassFragments = [
  { id: 1, w: 120, h: 140, top: '15%', left: '15%', rotate: 25, clip: 'polygon(0% 0%, 100% 20%, 80% 100%, 10% 80%)', speed: 8 },
  { id: 2, w: 180, h: 180, top: '65%', left: '75%', rotate: -35, clip: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)', speed: 12 },
  { id: 3, w: 90, h: 110, top: '25%', left: '80%', rotate: 15, clip: 'polygon(20% 0%, 100% 10%, 90% 100%, 0% 90%)', speed: 10 },
  { id: 4, w: 150, h: 90, top: '75%', left: '10%', rotate: -20, clip: 'polygon(0% 20%, 100% 0%, 80% 100%, 10% 90%)', speed: 9 },
];

export function Hero() {
  const { hero } = siteConfig;
  
  // --- 1. ABERRAÇÃO CROMÁTICA (VELOCIDADE DO MOUSE) ---
  const mouseVelocityX = useMotionValue(0);
  const rgbSplit = useSpring(mouseVelocityX, { stiffness: 400, damping: 25 });
  const shadowValue = useTransform(rgbSplit, (v) => `${v}px 0 0 rgba(255, 0, 0, 0.8), ${-v}px 0 0 rgba(83, 18, 18, 0.8)`);
  
  const lastMousePos = useRef({ x: 0, time: 0 });
  
  const handleMouseMove = (e: React.MouseEvent) => {
    const now = performance.now();
    const dt = now - lastMousePos.current.time;
    if (dt > 0) {
      const dx = e.clientX - lastMousePos.current.x;
      const velocity = (dx / dt) * 15;
      mouseVelocityX.set(Math.max(-40, Math.min(40, velocity)));
    }
    lastMousePos.current = { x: e.clientX, time: now };
  };

  useEffect(() => {
    const interval = setInterval(() => mouseVelocityX.set(0), 100);
    return () => clearInterval(interval);
  }, [mouseVelocityX]);

  // --- 2. DECODIFICADOR DE SENHA LENTO (3 Segundos) ---
  const [decodedTitle, setDecodedTitle] = useState("");
  useEffect(() => {
    let iteration = 0;
    const duration = 3000;
    const intervalTime = 40;
    const steps = duration / intervalTime;
    const stepSize = hero.title.length / steps;
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*X?!";

    const interval = setInterval(() => {
      setDecodedTitle(hero.title.split("").map((char, index) => {
        if (index < iteration) return char;
        return chars[Math.floor(Math.random() * chars.length)];
      }).join(""));

      if (iteration >= hero.title.length) {
        clearInterval(interval);
        setDecodedTitle(hero.title);
      }
      iteration += stepSize;
    }, intervalTime);
    return () => clearInterval(interval);
  }, [hero.title]);

  // --- 3. COUNTDOWN CONTÍNUO ---
  const [timeLeft, setTimeLeft] = useState("CALCULATING...");
  const [isZero, setIsZero] = useState(false);

  useEffect(() => {
    const target = new Date(hero.targetDate).getTime();
    let animationFrameId: number;

    const updateTimer = () => {
      const now = new Date().getTime();
      const distance = target - now;

      if (distance <= 0) {
        setIsZero(true);
        setTimeLeft("00d : 00h : 00m : 00s : 000ms");
        return;
      }

      const d = Math.floor(distance / (1000 * 60 * 60 * 24)).toString().padStart(2, '0');
      const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)).toString().padStart(2, '0');
      const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)).toString().padStart(2, '0');
      const s = Math.floor((distance % (1000 * 60)) / 1000).toString().padStart(2, '0');
      const ms = Math.floor(distance % 1000).toString().padStart(3, '0');

      setTimeLeft(`${d}d : ${h}h : ${m}m : ${s}s : ${ms}ms`);
      animationFrameId = requestAnimationFrame(updateTimer);
    };

    animationFrameId = requestAnimationFrame(updateTimer);
    return () => cancelAnimationFrame(animationFrameId);
  }, [hero.targetDate]);

  return (
    <section 
      id="hero" 
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden"
    >
      
      {/* --- BACKGROUND: MALHA 3D ASSIMÉTRICA CENTRALIZADA (BEM GRANDE) --- */}
      <div className="absolute inset-0 pointer-events-none opacity-50 mix-blend-screen flex items-center justify-center overflow-hidden" style={{ perspective: "1000px" }}>
        <motion.svg 
          className="absolute w-[180vw] h-[180vh]" 
          preserveAspectRatio="xMidYMid slice"
          style={{ rotateX: "30deg", transformOrigin: "center center" }}
        >
          <filter id="heroWavyMesh">
            <feTurbulence type="fractalNoise" baseFrequency="0.015 0.05" numOctaves="3" result="noise">
              <animate attributeName="baseFrequency" values="0.015 0.05; 0.015 0.15; 0.015 0.05" dur="3s" repeatCount="indefinite" />
            </feTurbulence>
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="80" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          
          <pattern id="heroGrid" width="80" height="80" patternUnits="userSpaceOnUse">
            <path d="M 0 40 L 80 40" fill="none" stroke="rgba(220,38,38,0.5)" strokeWidth="1" />
            <path d="M 40 0 L 40 80" fill="none" stroke="rgba(220,38,38,0.5)" strokeWidth="1" />
          </pattern>
          
          <rect width="100%" height="100%" fill="url(#heroGrid)" filter="url(#heroWavyMesh)" />
        </motion.svg>
        
        {/* Degradê Radial Escuro nas Bordas para Focar o Brilho no Centro */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_70%)]"></div>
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

      {/* --- HUD MILITAR (CANTOS) --- */}
      <div className="absolute top-8 left-8 md:top-12 md:left-12 flex flex-col gap-1 text-white/40 font-mono text-[10px] tracking-[0.2em] pointer-events-none z-10">
        <Crosshair className="w-5 h-5 mb-2 text-red-600 animate-[spin_4s_linear_infinite]" />
        <span>{hero.hudInfo[0]}</span>
        <span>{hero.hudInfo[1]}</span>
      </div>
      <div className="absolute bottom-8 right-8 md:bottom-12 md:right-12 flex flex-col items-end gap-1 text-white/40 font-mono text-[10px] tracking-[0.2em] text-right pointer-events-none z-10">
        <span>{hero.hudInfo[2]}</span>
        <span className="text-red-500 animate-pulse">{hero.hudInfo[3]}</span>
        <div className="w-8 h-[1px] bg-red-600 mt-2"></div>
      </div>

      {/* --- CONTEÚDO CENTRAL --- */}
      <div className="relative z-10 flex flex-col items-center text-center w-full px-6">
        
        {/* Título Gigante, Transparente com Stroke e Glitch Magnético */}
        <motion.h1 
          className="text-[15vw] md:text-[12vw] font-black uppercase tracking-[0.1em] leading-none select-none mix-blend-screen font-[family-name:var(--font-heading)]"
          style={{ 
            color: 'transparent',
            WebkitTextStroke: '2px rgba(255,255,255,0.9)',
            textShadow: shadowValue
          }}
        >
          {decodedTitle}
        </motion.h1>
        
        <p className="mt-4 mb-16 text-zinc-500 font-mono text-xs md:text-sm tracking-[0.4em] uppercase">
          &gt; Acesso liberado no tempo zero_
        </p>

        {/* --- COUNTDOWN EM GLASSMORPHISM --- */}
        {!isZero ? (
          <div className="relative overflow-hidden bg-black/40 backdrop-blur-xl border border-white/10 px-8 md:px-12 py-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1/2 h-[10px] bg-red-600/30 blur-md"></div>
            
            <div className="font-mono font-bold text-red-500 text-xs tracking-widest mb-2 flex items-center justify-center gap-2">
              <div className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></div>
              SYSTEM_SYNC
            </div>
            
            <div className="font-mono text-xl md:text-3xl lg:text-4xl text-white font-light tracking-widest tabular-nums">
              T-MINUS: <span className="font-black text-white">{timeLeft}</span>
            </div>
          </div>
        ) : (
          <motion.a 
            href="#tickets"
            initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative overflow-hidden group bg-red-600 text-black px-12 py-6 flex items-center gap-4 border border-red-500 shadow-[0_0_40px_rgba(220,38,38,0.4)]"
          >
            <LockOpen className="w-6 h-6 animate-bounce" />
            <span className="font-black font-mono text-lg md:text-xl uppercase tracking-widest">
              {hero.postZeroMessage}
            </span>
            <div className="absolute top-0 left-0 w-8 h-full bg-white/40 blur-md -skew-x-12 -translate-x-24 group-hover:animate-[scan_1s_ease-in-out_infinite]"></div>
          </motion.a>
        )}

      </div>
    </section>
  );
}