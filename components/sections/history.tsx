"use client";

import { motion } from "framer-motion";
import { MapPin, Calendar } from "lucide-react";

export function History() {
  return (
    <section className="py-24 bg-zinc-950 text-white relative">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-4 leading-none">
              Nós Ocupamos <br />
              <span className="text-zinc-600">O Esquecido.</span>
            </h2>
            <p className="text-zinc-400 max-w-lg">
              A FABRIKA não acontece em clubes. Nós ressignificamos a arquitetura morta da cidade. Veja onde já estivemos.
            </p>
          </div>
        </div>

        {/* EDIÇÃO 01: O PRÉDIO */}
        <div className="grid lg:grid-cols-2 gap-12 mb-24 items-center">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="relative group"
          >
            <div className="absolute -inset-4 bg-red-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <img 
              src="https://images.unsplash.com/photo-1550989460-0adf9ea622e2?q=80&w=1000&auto=format&fit=crop" 
              alt="Edição Prédio Abandonado" 
              className="relative w-full aspect-video object-cover grayscale group-hover:grayscale-0 transition-all duration-700 border border-zinc-800"
            />
            {/* Data Overlay */}
            <div className="absolute top-4 left-4 bg-black/80 backdrop-blur px-4 py-2 border border-zinc-700 flex items-center gap-2">
              <Calendar className="w-3 h-3 text-red-500" />
              <span className="text-xs font-mono font-bold">OUTUBRO 2024</span>
            </div>
          </motion.div>
          
          <div className="space-y-6">
            <h3 className="text-3xl font-black uppercase">Edição 01: O Arranha-Céus</h3>
            <p className="text-zinc-400 leading-relaxed">
              Ocupamos os últimos 3 andares de um prédio comercial abandonado no Centro. 
              12 horas de som ininterrupto com vista panorâmica para o caos urbano.
            </p>
            <div className="flex items-center gap-2 text-red-500 text-sm font-bold uppercase tracking-widest">
              <MapPin className="w-4 h-4" /> Rua Major Facundo, Centro
            </div>
          </div>
        </div>

        {/* EDIÇÃO 02: O TÚNEL */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1 space-y-6 text-right lg:text-left">
            <h3 className="text-3xl font-black uppercase">Edição 02: O Túnel</h3>
            <p className="text-zinc-400 leading-relaxed">
              Uma experiência subterrânea. Transformamos um túnel de drenagem desativado em um bunker de luz e som. 
              Acústica natural de concreto e umidade controlada.
            </p>
            <div className="flex items-center justify-end lg:justify-start gap-2 text-red-500 text-sm font-bold uppercase tracking-widest">
              <MapPin className="w-4 h-4" /> Via Expressa, Papicu
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2 relative group"
          >
            <div className="absolute -inset-4 bg-red-600/20 blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700"></div>
            <img 
              src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1000&auto=format&fit=crop" 
              alt="Edição Túnel" 
              className="relative w-full aspect-video object-cover grayscale group-hover:grayscale-0 transition-all duration-700 border border-zinc-800"
            />
             <div className="absolute top-4 right-4 bg-black/80 backdrop-blur px-4 py-2 border border-zinc-700 flex items-center gap-2">
              <Calendar className="w-3 h-3 text-red-500" />
              <span className="text-xs font-mono font-bold">FEVEREIRO 2025</span>
            </div>
          </motion.div>
        </div>

      </div>
    </section>
  );
}