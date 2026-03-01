"use client";

import { ShieldCheck } from "lucide-react";

// Lista atualizada de patrocinadores
const partners = [
  { name: "Prefeitura de Fortaleza", logo: "/partners/prefeitura.png" },
  { name: "Governo do Ceará", logo: "/partners/governo.png" },
  { name: "Heineken", logo: "/partners/heineken.png" },
  { name: "Budweiser", logo: "/partners/budweiser.png" },
  { name: "Red Bull", logo: "/partners/redbull.png" },
];

// MATEMÁTICA DO LOOP:
// O CSS move -33.33% (um terço). Então precisamos de EXATAMENTE 3 cópias.
// Assim, quando a animação terminar de mover o 1º grupo, ela reseta para o início
// e o usuário não percebe o corte.
const marqueePartners = [...partners, ...partners, ...partners];

export function Partners() {
  return (
    <section className="py-12 bg-black border-y border-zinc-900 overflow-hidden relative">
      
      {/* Selo de Segurança */}
      <div className="absolute top-0 left-0 bg-red-600/10 backdrop-blur-md px-4 py-1 flex items-center gap-2 z-20 border-r border-b border-red-600/20">
        <ShieldCheck className="w-3 h-3 text-red-500" />
        <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest">
          Apoio Oficial
        </span>
      </div>

      <div className="flex overflow-x-hidden group mt-4 relative">
        {/* Gradientes laterais (Fade in/out para suavizar bordas) */}
        <div className="absolute top-0 bottom-0 left-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none"></div>
        <div className="absolute top-0 bottom-0 right-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none"></div>

        {/* Animação Marquee:
            - animate-marquee: roda infinitamente.
            - group-hover:paused: para a animação quando passa o mouse em cima.
        */}
        <div className="flex gap-16 animate-marquee group-hover:[animation-play-state:paused] items-center whitespace-nowrap px-4 will-change-transform">
          {marqueePartners.map((partner, index) => (
            <div 
              key={index}
              className="w-32 h-20 flex items-center justify-center opacity-40 hover:opacity-100 transition-all duration-300 shrink-0"
            >
              <img 
                src={partner.logo} 
                alt={partner.name} 
                className="h-12 w-auto max-w-[140px] object-contain brightness-0 invert hover:scale-110 transition-transform duration-300" 
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                  e.currentTarget.parentElement!.innerHTML = `<span class="text-zinc-600 font-mono text-xs font-bold uppercase tracking-widest border border-zinc-800 px-2 py-1">${partner.name}</span>`;
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}