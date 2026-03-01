"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import Link from "next/link";
import { Ticket, MapPin, Disc, Info } from "lucide-react";

export function FabrikaFrame({ children }: { children: React.ReactNode }) {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <div className="relative min-h-screen border-x border-zinc-900 mx-0 md:mx-12 lg:mx-16">
      
      {/* 6. BARRA DE PROGRESSO (Topo) */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-zinc-900 z-50">
        <motion.div className="h-full bg-red-600 origin-left" style={{ scaleX }} />
      </div>

      {/* 8. MARQUEE VERTICAL (Laterais) - Apenas Desktop */}
      <div className="fixed top-0 left-0 bottom-0 w-12 hidden md:flex flex-col justify-center items-center border-r border-zinc-900 bg-black z-40 overflow-hidden">
        <div className="rotate-180 [writing-mode:vertical-rl] animate-marquee whitespace-nowrap text-xs font-mono text-zinc-600 font-bold tracking-[0.3em] uppercase opacity-50">
          BUY TICKETS • ACCESS GRANTED • SYSTEM ONLINE • BUY TICKETS • ACCESS GRANTED • SYSTEM ONLINE •
        </div>
      </div>
      <div className="fixed top-0 right-0 bottom-0 w-12 hidden md:flex flex-col justify-center items-center border-l border-zinc-900 bg-black z-40 overflow-hidden">
        <div className="[writing-mode:vertical-rl] animate-marquee whitespace-nowrap text-xs font-mono text-red-900 font-bold tracking-[0.3em] uppercase">
           BUY TICKETS NOW • LIMITED CAPACITY • BUY TICKETS NOW • LIMITED CAPACITY •
        </div>
      </div>

      {/* 1. CORNER NAV (Navegação de 4 Cantos) */}
      {/* Topo Esquerdo: Logo */}
      <div className="fixed top-6 left-6 md:left-20 z-50 mix-blend-difference">
        <Link href="/" className="text-xl font-black text-white uppercase tracking-tighter hover:text-red-500 transition-colors">
          FBRK<span className="text-red-600">.</span>
        </Link>
      </div>

      {/* Topo Direito: Ingressos */}
      <div className="fixed top-6 right-6 md:right-20 z-50">
        <Link href="#tickets" className="group flex items-center gap-2 text-white hover:text-red-600 transition-colors">
          <span className="hidden md:block font-mono text-xs font-bold uppercase tracking-widest group-hover:line-through">Ingressos</span>
          <Ticket className="w-6 h-6" />
        </Link>
      </div>

      {/* Baixo Esquerdo: Line-up */}
      <div className="fixed bottom-6 left-6 md:left-20 z-40 mix-blend-difference">
        <Link href="#lineup" className="group flex items-center gap-2 text-white hover:text-red-600 transition-colors">
          <Disc className="w-6 h-6 animate-spin-slow" />
          <span className="hidden md:block font-mono text-xs font-bold uppercase tracking-widest">Line-up</span>
        </Link>
      </div>

      {/* Baixo Direito: Infos */}
      <div className="fixed bottom-6 right-6 md:right-20 z-50">
        <Link href="#faq" className="group flex items-center gap-2 text-white hover:text-red-600 transition-colors">
          <span className="hidden md:block font-mono text-xs font-bold uppercase tracking-widest">Infos</span>
          <Info className="w-6 h-6" />
        </Link>
      </div>

      {/* 3. GRID EXPOSTO (Lines) */}
      <div className="absolute inset-0 pointer-events-none z-0">
        {/* Linha Central */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-zinc-900/50 hidden lg:block"></div>
        {/* Linhas Horizontais a cada 500px (opcional, dá ar técnico) */}
        <div className="absolute top-[500px] left-0 right-0 h-px bg-zinc-900/50"></div>
        <div className="absolute top-[1200px] left-0 right-0 h-px bg-zinc-900/50"></div>
      </div>

      {/* CONTEÚDO PRINCIPAL */}
      <div className="relative z-10">
        {children}
      </div>

    </div>
  );
}