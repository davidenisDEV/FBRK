"use client";

import { useState, useEffect } from "react";
import { Menu, X, Ticket } from "lucide-react";
import { siteConfig } from "@/config/site-config";
import Link from "next/link";
import { usePathname } from "next/navigation";

// --- SUB-COMPONENTE: LINK COM EFEITO SCRAMBLE (HACKER) ---
function ScrambleLink({ href, label, isActive, onClick }: { href: string, label: string, isActive: boolean, onClick?: () => void }) {
  const [displayText, setDisplayText] = useState(label);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (isHovered) {
      let iteration = 0;
      const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*";
      const interval = setInterval(() => {
        setDisplayText(label.split("").map((char, index) => {
          if (index < iteration) return char;
          return chars[Math.floor(Math.random() * chars.length)];
        }).join(""));

        if (iteration >= label.length) clearInterval(interval);
        iteration += 1 / 3;
      }, 30);
      return () => clearInterval(interval);
    } else {
      setDisplayText(label);
    }
  }, [isHovered, label]);

  return (
    <Link
      href={href}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={`text-xs font-bold tracking-widest uppercase transition-colors duration-300 flex items-center gap-2 ${
        isActive ? 'text-red-500' : 'text-zinc-400 hover:text-white'
      }`}
    >
      {isActive && <span className="w-1.5 h-1.5 bg-red-600 animate-pulse rounded-full"></span>}
      {displayText}
    </Link>
  );
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { navItems } = siteConfig;

  // Lógica para saber se o link está ativo baseado na URL atual
  const checkIsActive = (href: string) => {
    if (href.includes('#')) return pathname === '/';
    return pathname === href;
  };

  return (
    // Z-[999] garante que a Navbar Flutuante fique na frente de tudo (incluindo as malhas 3D)
    <header className="fixed top-6 left-1/2 -translate-x-1/2 w-[95%] max-w-6xl z-[999]">
      
      {/* --- DESKTOP: CÁPSULA TÁTICA --- */}
      <nav className="hidden md:flex items-center justify-between bg-zinc-950/80 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 transition-all duration-500 group hover:border-b-red-600/50 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.8)] hover:shadow-[0_10px_40px_-10px_rgba(220,38,38,0.3)]">
        
        {/* LOGO FABRIKA */}
        <Link href="/" className="text-xl font-black tracking-tighter text-red-600 uppercase flex-shrink-0">
          FABRIKA<span className="text-white">ROOM</span>
        </Link>

        {/* LINKS DINÂMICOS */}
        <div className="flex items-center gap-8">
          {navItems.map((item) => (
            <ScrambleLink 
              key={item.label} 
              href={item.href} 
              label={item.label} 
              isActive={checkIsActive(item.href)} 
            />
          ))}
        </div>

        {/* CTA INGRESSOS */}
        <Link 
          href="/tickets" 
          className="flex items-center gap-2 px-6 py-2.5 bg-red-600 text-white hover:bg-white hover:text-black text-xs font-black uppercase tracking-widest transition-colors rounded-full shadow-[0_0_15px_rgba(220,38,38,0.3)] hover:shadow-none"
        >
          <Ticket className="w-4 h-4" /> 
          Autorização
        </Link>
      </nav>

      {/* --- MOBILE: CÁPSULA COMPACTA --- */}
      <nav className="md:hidden flex items-center justify-between bg-zinc-950/80 backdrop-blur-xl border border-white/10 rounded-full px-5 py-3 shadow-2xl">
        <Link href="/" className="text-xl font-black tracking-tighter text-white uppercase">
          FABRIKA<span className="text-red-600">.</span>
        </Link>
        
        <button className="text-white p-1" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6 text-red-500" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* --- MOBILE: MENU DROPDOWN --- */}
      {isOpen && (
        <div className="md:hidden absolute top-[120%] left-0 w-full bg-zinc-950/95 backdrop-blur-xl border border-zinc-800 rounded-2xl p-6 flex flex-col gap-6 animate-in slide-in-from-top-2 shadow-[0_30px_60px_rgba(0,0,0,0.9)]">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`text-xl font-black uppercase tracking-tighter transition-colors ${
                checkIsActive(item.href) ? 'text-red-600' : 'text-zinc-400 hover:text-white'
              }`}
              onClick={() => setIsOpen(false)}
            >
              {checkIsActive(item.href) && "> "} {item.label}
            </Link>
          ))}
          <Link 
            href="/tickets"
            onClick={() => setIsOpen(false)}
            className="mt-4 w-full flex justify-center items-center gap-2 bg-red-600 rounded-full py-4 text-white font-black uppercase tracking-widest"
          >
            Obter Acesso <Ticket className="w-5 h-5" />
          </Link>
        </div>
      )}
    </header>
  );
}