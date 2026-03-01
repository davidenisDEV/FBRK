"use client";

import { useState, useEffect } from "react";
import { Menu, X, Ticket } from "lucide-react";
import { siteConfig } from "@/config/site-config";
import Link from "next/link";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "LINE-UP", href: "#lineup" },
    { name: "LOCAL", href: "#locations" },
    { name: "HISTÓRICO", href: "#history" }, // Assumindo que você criou o componente History
    { name: "MERCH", href: "#merch" },
    { name: "INFOS", href: "#faq" },
  ];

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
        scrolled 
        ? "bg-black/90 backdrop-blur-md border-zinc-800 py-3" 
        : "bg-transparent border-transparent py-6"
      }`}
    >
      <div className="container mx-auto flex items-center justify-between px-6">
        
        {/* LOGO FABRIKA */}
        <Link href="/" className="text-2xl font-black tracking-tighter text-white uppercase group">
          FABRIKA<span className="text-red-600 group-hover:text-white transition-colors">.</span>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-xs font-bold tracking-widest text-zinc-400 hover:text-white hover:text-outline transition-all"
            >
              {item.name}
            </Link>
          ))}
          
          {/* CTA Principal */}
          <Link 
            href="#tickets" 
            className="flex items-center gap-2 px-6 py-2 bg-red-600 hover:bg-white hover:text-black text-white text-xs font-black uppercase tracking-widest transition-all clip-path-slant"
            style={{ clipPath: "polygon(10% 0, 100% 0, 100% 100%, 0% 100%)" }} // Estilo "corte" industrial
          >
            <Ticket className="w-4 h-4" /> 
            Ingressos
          </Link>
        </nav>

        {/* Mobile Menu Button */}
        <button className="md:hidden text-white p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-zinc-950 border-b border-zinc-800 p-6 flex flex-col gap-4 animate-in slide-in-from-top-5">
          {navLinks.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className="text-lg font-black text-zinc-400 hover:text-red-600 uppercase tracking-tighter"
              onClick={() => setIsOpen(false)}
            >
              {item.name}
            </Link>
          ))}
          <Link 
            href="#tickets"
            onClick={() => setIsOpen(false)}
            className="mt-4 w-full flex justify-center items-center gap-2 bg-red-600 py-4 text-white font-black uppercase"
          >
            Garantir Ingresso
          </Link>
        </div>
      )}
    </header>
  );
}