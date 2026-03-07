"use client";

import { useState, useEffect, useRef } from "react";
import { siteConfig } from "@/config/site-config";
import { Instagram, MapPin, Mail, Music2, ShieldCheck, Crosshair } from "lucide-react";
import Link from "next/link";
import { motion, useMotionValue, useTransform, useSpring } from "framer-motion";

export function Footer() {
  const { footer, business } = siteConfig;
  
  // --- ITENS 2 e 4: Rastreamento de Mouse para Lanterna e Coordenadas ---
  const footerRef = useRef<HTMLElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  
  // Coordenadas suavizadas para a lanterna (para não ficar dura)
  const smoothX = useSpring(mouseX, { damping: 50, stiffness: 400 });
  const smoothY = useSpring(mouseY, { damping: 50, stiffness: 400 });

  // Estado para visualização textual na tela
  const [coords, setCoords] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!footerRef.current) return;
    const rect = footerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    mouseX.set(x);
    mouseY.set(y);
    setCoords({ x: Math.round(x), y: Math.round(y) });
  };

  // --- ITEM 3: Relógio de Servidor em Milissegundos ---
  const [serverTime, setServerTime] = useState("00:00:00:000");

  useEffect(() => {
    let animationFrameId: number;
    
    const updateClock = () => {
      const now = new Date();
      const h = now.getHours().toString().padStart(2, "0");
      const m = now.getMinutes().toString().padStart(2, "0");
      const s = now.getSeconds().toString().padStart(2, "0");
      const ms = now.getMilliseconds().toString().padStart(3, "0");
      setServerTime(`${h}:${m}:${s}:${ms}`);
      animationFrameId = requestAnimationFrame(updateClock);
    };

    animationFrameId = requestAnimationFrame(updateClock);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  // --- ITEM 6: Input de Comando ---
  const [emailValue, setEmailValue] = useState("");

  return (
    <footer 
      ref={footerRef}
      onMouseMove={handleMouseMove}
      className="relative bg-black text-zinc-400 border-t border-zinc-900 overflow-hidden"
    >
      
      {/* --- ITEM 2: GRID INTERATIVO (LANTERNA REVELANDO CÓDIGO) --- */}
      <motion.div 
        className="absolute inset-0 pointer-events-none z-0 opacity-20"
        style={{
          background: useTransform(
            [smoothX, smoothY],
            ([x, y]) => `radial-gradient(400px circle at ${x}px ${y}px, rgba(220, 38, 38, 0.4), transparent 80%)`
          )
        }}
      >
        {/* Fundo de código "fake" que só aparece onde a lanterna passa */}
        <div className="w-full h-full text-[8px] font-mono leading-none text-red-600/50 break-words opacity-30 select-none overflow-hidden mix-blend-color-dodge">
          {Array.from({ length: 150 }).map((_, i) => (
            <span key={i}>
              01000110 01000010 01010010 01001011 00100000 01010011 01011001 01010011 01010100 01000101 01001101 {Math.random() > 0.5 ? 'ERROR ' : 'OK '}
            </span>
          ))}
        </div>
      </motion.div>

      <div className="container mx-auto px-6 py-16 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Marca e Conceito */}
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-red-600 tracking-tighter uppercase relative group inline-block">
              FABRIKA<span className="text-white">ROOM</span>
              <div className="absolute -inset-2 bg-red-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </h2>
            <p className="text-sm text-zinc-500 leading-relaxed font-mono">
              <span className="text-red-600 font-bold uppercase tracking-widest">/// UNDERGROUND CULTURE</span> <br/>
              {footer.concept}
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/fabrika_room" target="_blank" rel="noreferrer" className="w-10 h-10 border border-zinc-800 flex items-center justify-center hover:bg-red-600 hover:text-white hover:border-red-600 transition-all shadow-[0_0_15px_rgba(220,38,38,0)] hover:shadow-[0_0_15px_rgba(220,38,38,0.4)]"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 border border-zinc-800 flex items-center justify-center hover:bg-red-600 hover:text-white hover:border-red-600 transition-all shadow-[0_0_15px_rgba(220,38,38,0)] hover:shadow-[0_0_15px_rgba(220,38,38,0.4)]"><Music2 size={18} /></a>
            </div>
          </div>

          {/* Acesso Rápido */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-widest mb-6 text-xs flex items-center gap-2">
              <span className="w-1 h-3 bg-red-600"></span> Menu
            </h3>
            <ul className="space-y-3 text-sm font-mono uppercase tracking-wider">
              {footer.links.map((link, i) => (
                <li key={i}>
                  <Link href={link.href} className="group flex items-center text-zinc-500 hover:text-white transition-colors">
                    <span className="opacity-0 group-hover:opacity-100 text-red-600 mr-2 transition-all">&gt;_</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contato e Item 6: Input de Terminal */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-widest mb-6 text-xs flex items-center gap-2">
              <span className="w-1 h-3 bg-red-600"></span> Transmissão
            </h3>
            <ul className="space-y-4 text-xs font-mono text-zinc-500 mb-6">
              <li className="flex items-start gap-3">
                <MapPin className="shrink-0 text-red-600" size={14} />
                <span>{business.address}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="shrink-0 text-red-600" size={14} />
                <span>{business.email}</span>
              </li>
            </ul>

            {/* --- ITEM 6: INPUT DE TERMINAL --- */}
            <div className="bg-black border border-zinc-800 p-3 font-mono text-xs focus-within:border-red-600 transition-colors">
              <div className="flex flex-col gap-1">
                <span className="text-red-500">root@fbrk:~# <span className="text-zinc-400">add_email</span></span>
                <div className="flex items-center gap-2">
                  <span className="text-green-500">&gt;</span>
                  <input 
                    type="email" 
                    value={emailValue}
                    onChange={(e) => setEmailValue(e.target.value)}
                    placeholder="[insira contato]" 
                    className="bg-transparent text-white outline-none w-full placeholder:text-zinc-700"
                  />
                  {emailValue.length === 0 && <span className="w-2 h-3 bg-red-600 animate-pulse shrink-0"></span>}
                </div>
              </div>
            </div>
          </div>

          {/* --- ITEM 9: SELO DE SEGURANÇA CIBERNÉTICA COM LASER --- */}
          <div className="relative bg-zinc-900/30 p-6 border border-zinc-800 overflow-hidden group">
            {/* Laser de Varredura */}
            <div className="absolute top-0 left-0 w-full h-[2px] bg-red-600 shadow-[0_0_15px_#dc2626] animate-[scan_2s_linear_infinite] opacity-50 group-hover:opacity-100 z-0"></div>
            
            <div className="relative z-10">
              <h3 className="text-white font-bold mb-2 flex items-center gap-2 uppercase text-xs tracking-widest">
                <ShieldCheck className="text-red-600 w-4 h-4" /> {footer.securitySeal.title}
              </h3>
              <p className="text-[10px] font-mono text-zinc-500 mb-0 leading-relaxed">
                {footer.securitySeal.description}
              </p>
            </div>
            {/* Ruído no Fundo do Selo */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
          </div>
        </div>
        
        {/* --- RODAPÉ INFERIOR: PAINEL HUD (ITENS 3 e 4) --- */}
        <div className="border-t border-zinc-900 mt-16 pt-6 flex flex-col lg:flex-row justify-between items-center gap-4 text-[10px] font-mono text-zinc-600 uppercase tracking-widest">
          
          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <p>{footer.copyright}</p>
            
            {/* Item 4: Tracker do Mouse */}
            <div className="hidden md:flex items-center gap-2 border border-zinc-800 px-3 py-1 bg-black">
              <Crosshair className="w-3 h-3 text-red-600" />
              <span>TRACKING_POS: X:{coords.x} Y:{coords.y}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 sm:gap-8">
            {/* Item 3: Relógio de Servidor */}
            <div className="flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-red-600 rounded-full animate-pulse"></span>
              SYS.TIME: <span className="text-white w-24 inline-block text-right">{serverTime}</span>
            </div>
            <p>{footer.developer}</p>
          </div>

        </div>
      </div>
    </footer>
  );
}