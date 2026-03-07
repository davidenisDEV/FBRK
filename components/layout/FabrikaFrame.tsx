"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { Disc, Info, BatteryCharging, Wifi } from "lucide-react";
import { useEffect, useState } from "react";

export function FabrikaFrame({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });
  const [ping, setPing] = useState(12);

  // Simula variação de Ping de rede
  useEffect(() => {
    const interval = setInterval(() => {
      setPing(Math.floor(Math.random() * (45 - 8 + 1) + 8));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative min-h-screen border-x border-zinc-900 mx-0 md:mx-12 lg:mx-16">
      
      {/* BARRA DE PROGRESSO (Topo) */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-zinc-900 z-50">
        <motion.div className="h-full bg-red-600 origin-left" style={{ scaleX }} />
      </div>

      {/* MARQUEE VERTICAL (Lado Esquerdo) */}
      <div className="fixed top-0 left-0 bottom-0 w-12 hidden md:flex flex-col justify-center items-center border-r border-zinc-900 bg-black z-40 overflow-hidden">
        <div className="rotate-180 [writing-mode:vertical-rl] animate-marquee whitespace-nowrap text-xs font-mono text-zinc-600 font-bold tracking-[0.3em] uppercase">
          /// FABRIKA ROOM /// NO CAMERAS /// PURE TECHNO ///
        </div>
      </div>

      {/* MARQUEE VERTICAL (Lado Direito) */}
      <div className="fixed top-0 right-0 bottom-0 w-12 hidden md:flex flex-col justify-center items-center border-l border-zinc-900 bg-black z-40 overflow-hidden">
        <div className="[writing-mode:vertical-rl] animate-marquee whitespace-nowrap text-xs font-mono text-zinc-600 font-bold tracking-[0.3em] uppercase">
          /// STAY IN THE DARK /// DANCE OR DIE ///
        </div>
      </div>

      {/* HUD: BATERIA E PING (Topo Direito e Esquerdo) */}
      <div className="fixed top-6 left-6 md:left-20 z-40 hidden lg:flex items-center gap-2 text-zinc-600 font-mono text-[10px] uppercase tracking-widest mix-blend-difference">
        <Wifi className="w-3 h-3" /> LATENCY: <span className="text-red-500 font-bold">{ping}ms</span>
      </div>
      <div className="fixed top-6 right-6 md:right-20 z-40 hidden lg:flex items-center gap-2 text-zinc-600 font-mono text-[10px] uppercase tracking-widest mix-blend-difference">
        <BatteryCharging className="w-3 h-3 text-red-500" /> SYS_PWR: 100%
      </div>

      {/* Menus Inferiores */}
      <div className="fixed bottom-6 left-6 md:left-20 z-40 mix-blend-difference">
        <Link href="#lineup" className="group flex items-center gap-2 text-white hover:text-red-600 transition-colors">
          <Disc className="w-6 h-6 animate-spin-slow" />
          <span className="hidden md:block font-mono text-xs font-bold uppercase tracking-widest">Line-up</span>
        </Link>
      </div>
      <div className="fixed bottom-6 right-6 md:right-20 z-50">
        <Link href="#faq" className="group flex items-center gap-2 text-white hover:text-red-600 transition-colors">
          <span className="hidden md:block font-mono text-xs font-bold uppercase tracking-widest">Infos</span>
          <Info className="w-6 h-6" />
        </Link>
      </div>

      <div className="relative z-10">{children}</div>
    </div>
  );
}