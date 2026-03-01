"use client";

import { Instagram } from "lucide-react";

// Fotos simuladas (troque por links reais do insta depois se quiser)
const posts = [
  "https://images.unsplash.com/photo-1574155376612-bfa63eb4eb96?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1566737236500-c8ac43014a67?q=80&w=600&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=600&auto=format&fit=crop",
];

export function InstaFeed() {
  return (
    <section className="py-24 bg-zinc-950 border-t border-zinc-900 overflow-hidden">
      <div className="container mx-auto px-6 mb-12 flex justify-between items-end">
        <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
          #FBRK<span className="text-zinc-600">_LIVE</span>
        </h2>
        <a href="https://instagram.com/fabrika_room" target="_blank" className="flex items-center gap-2 text-red-600 hover:text-white transition-colors font-mono text-xs font-bold uppercase tracking-widest">
          <Instagram className="w-4 h-4" /> @fabrika_room
        </a>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4">
        {posts.map((src, i) => (
          <div key={i} className="group relative aspect-square overflow-hidden border border-zinc-900 bg-black">
            {/* Efeito Glitch no Hover */}
            <div className="absolute inset-0 bg-red-600 mix-blend-color opacity-0 group-hover:opacity-50 transition-opacity z-10"></div>
            <img 
              src={src} 
              alt="Instagram Post" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
            />
            {/* Ruído extra */}
            <div className="absolute inset-0 opacity-20 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')]"></div>
          </div>
        ))}
      </div>
    </section>
  );
}