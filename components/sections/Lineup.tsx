"use client";

import { motion } from "framer-motion";
import { Lock, Disc, AlertTriangle } from "lucide-react";

const artists = [
  {
    name: "EVERON DJ",
    genre: "Hard Techno / Industrial",
    image: "", // Sem foto propositalmente
    status: "REVEALED",
    special: true // Destaque brutalista
  },
  {
    name: "DJ KORVO",
    genre: "Acid Techno",
    image: "https://images.unsplash.com/photo-1571266028243-37160d7f2e2e?q=80&w=600&auto=format&fit=crop",
    status: "REVEALED",
    special: false
  },
  {
    name: "HEADLINER #01",
    genre: "Berlin Sound",
    image: "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?q=80&w=600&auto=format&fit=crop",
    status: "LOCKED",
    special: false
  },
  {
    name: "HEADLINER #02",
    genre: "Dark Wave",
    image: "https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=600&auto=format&fit=crop",
    status: "LOCKED",
    special: false
  }
];

export function Lineup() {
  return (
    <section id="lineup" className="py-32 bg-zinc-950 text-white relative border-b border-red-900/20 overflow-hidden">
      
      {/* Texto de Fundo Gigante (Decorativo) */}
      <div className="absolute top-20 left-0 w-full overflow-hidden pointer-events-none opacity-10 select-none">
        <h1 className="text-[20vw] font-black text-transparent stroke-white leading-none whitespace-nowrap animate-marquee">
          NO SIGNAL DETECTED SYSTEM FAILURE
        </h1>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-20 gap-6">
          <div>
            <div className="glitch-text text-5xl md:text-8xl font-black uppercase tracking-tighter mb-2" data-text="LINE_UP">
              LINE_UP
            </div>
            <p className="text-red-600 font-mono text-sm tracking-widest uppercase bg-red-900/10 inline-block px-2">
              /// A ordem dos fatores altera o caos
            </p>
          </div>
          <AlertTriangle className="w-12 h-12 text-red-600 animate-pulse hidden md:block" />
        </div>

        {/* Grid Assimétrico (Masonry Fake) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8">
          
          {artists.map((artist, index) => {
            // Lógica de Assimetria: Alguns cards ocupam mais colunas, outros são deslocados
            const colSpan = index === 0 ? "lg:col-span-8" : "lg:col-span-4";
            const offset = index % 2 === 0 ? "md:translate-y-12" : "md:-translate-y-0";
            
            return (
              <motion.div 
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`${colSpan} ${offset} group relative`}
              >
                {/* Card Brutalista */}
                <div className={`relative bg-black border-2 border-zinc-800 hover:border-red-600 transition-colors duration-300 ${artist.special ? 'border-red-600 shadow-[8px_8px_0px_#cc0000]' : ''}`}>
                  
                  {/* Container da Imagem */}
                  <div className="relative overflow-hidden aspect-[4/5] md:aspect-square filter grayscale group-hover:grayscale-0 transition-all duration-500">
                    
                    {artist.image ? (
                      <img 
                        src={artist.image} 
                        alt={artist.name}
                        className={`w-full h-full object-cover ${artist.status === "LOCKED" ? "blur-xl opacity-30" : ""}`} 
                      />
                    ) : (
                      // Placeholder "NO SIGNAL" para Everon DJ
                      <div className="w-full h-full bg-zinc-900 flex flex-col items-center justify-center relative overflow-hidden">
                         <div className="absolute inset-0 opacity-20 bg-[url('https://media.giphy.com/media/oEI9uBYSzLpBK/giphy.gif')] bg-cover mix-blend-overlay"></div>
                         <p className="text-zinc-700 font-black text-4xl rotate-45 border-4 border-zinc-700 p-4">NO SIGNAL</p>
                      </div>
                    )}

                    {/* Overlay de Bloqueio */}
                    {artist.status === "LOCKED" && (
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-red-600 text-black font-black text-xl uppercase tracking-widest -rotate-12 px-6 py-2">
                          <Lock className="w-4 h-4 inline mr-2" /> Bloqueado
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Info do Artista */}
                  <div className="p-6 border-t-2 border-zinc-800 group-hover:border-red-600 bg-black relative z-20">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className={`font-black uppercase leading-none ${artist.special ? 'text-4xl md:text-5xl text-red-500' : 'text-2xl text-white'}`}>
                        {artist.name}
                      </h3>
                      {artist.status === "REVEALED" && <Disc className={`w-6 h-6 ${artist.special ? 'text-white animate-spin-slow' : 'text-zinc-600'}`} />}
                    </div>
                    
                    <div className="flex items-center gap-2">
                      <div className="h-[2px] w-8 bg-zinc-700 group-hover:bg-red-600 transition-colors"></div>
                      <p className="text-zinc-500 font-mono text-xs uppercase tracking-widest">
                        {artist.genre}
                      </p>
                    </div>
                  </div>

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}