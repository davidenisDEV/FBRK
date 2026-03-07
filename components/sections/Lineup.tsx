"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Lock, Disc, AlertTriangle, Instagram } from "lucide-react";
import { siteConfig } from "@/config/site-config";

// Componente Isolado do Artista para lidar com os 1000ms de hover independente
function ArtistCard({ artist, index }: { artist: any, index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isRevealed, setIsRevealed] = useState(false);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isHovered && artist.status === "REVEALED") {
      // Exige 1 segundo (1000ms) com o mouse em cima para decodificar
      timer = setTimeout(() => setIsRevealed(true), 1000);
    } else {
      setIsRevealed(false);
    }
    return () => clearTimeout(timer);
  }, [isHovered, artist.status]);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="h-full group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className={`relative h-full flex flex-col border-2 transition-all duration-300 overflow-hidden ${
        isRevealed ? 'border-red-600 bg-red-600 shadow-[8px_8px_0px_#cc0000]' : 'border-zinc-800 bg-black'
      }`}>
        
        {/* CONTAINER VISUAL (Foto vs TV Static) */}
        <div className="relative aspect-square overflow-hidden flex-shrink-0">
          
          {artist.status === "LOCKED" ? (
            <div className="absolute inset-0 bg-zinc-950 flex flex-col items-center justify-center">
              <div className="bg-red-600 text-black font-black text-2xl uppercase tracking-widest -rotate-12 px-8 py-2 shadow-lg">
                <Lock className="w-5 h-5 inline mr-2" /> Bloqueado
              </div>
            </div>
          ) : isRevealed ? (
            // A FOTO REVELADA
            <img 
              src={artist.image || "https://images.unsplash.com/photo-1598387993441-a364f854c3e1?q=80&w=600&auto=format&fit=crop"} // Fallback caso não tenha imagem
              alt={artist.name}
              className="w-full h-full object-cover filter grayscale contrast-125" 
            />
          ) : (
            // NO SIGNAL - CHUVISCO
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black">
              {/* Efeito de estática (Noise) */}
              <div className="absolute inset-0 opacity-30 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] animate-pulse"></div>
              {/* GIF de TV Static de fundo para dar movimento */}
              <div className="absolute inset-0 opacity-20 mix-blend-screen bg-[url('https://media.giphy.com/media/Yy26NRbpB9lDi/giphy.gif')] bg-cover"></div>
              <p className="text-zinc-600 font-black text-4xl md:text-5xl border-4 border-zinc-600 p-4 z-10 uppercase tracking-tighter mix-blend-difference">
                No Signal
              </p>
              {isHovered && <p className="absolute bottom-4 text-red-600 font-mono text-xs animate-pulse z-10 bg-black/50 px-2">Decodificando sinal...</p>}
            </div>
          )}
        </div>

        {/* CONTAINER DE TEXTO E DADOS (Muda de Preto p/ Vermelho) */}
        <div className={`flex-1 p-6 md:p-8 flex flex-col justify-between transition-colors duration-300 ${
          isRevealed ? 'bg-red-600 text-black' : 'bg-black text-white'
        }`}>
          <div>
            <div className="flex justify-between items-start mb-4">
              <h3 className={`font-black uppercase leading-[0.9] tracking-tighter text-3xl md:text-4xl`}>
                {artist.name}
              </h3>
              {isRevealed && <Disc className="w-8 h-8 animate-spin-slow shrink-0" />}
            </div>
            
            <p className={`font-mono text-xs uppercase tracking-widest mb-4 font-bold ${isRevealed ? 'text-black/70' : 'text-red-500'}`}>
              [ {artist.genre} ]
            </p>
            
            {/* Texto Descritivo */}
            <p className={`text-sm leading-relaxed ${isRevealed ? 'text-black/80 font-medium' : 'text-zinc-500 font-mono'}`}>
              {isRevealed ? artist.description : "DATA ENCRYPTED. HOVER TO DECODE."}
            </p>
          </div>

          {/* RODAPÉ DO CARD COM REDES (Aparece ao revelar) */}
          <div className="mt-8 flex justify-between items-end">
            <div className="h-[2px] w-12 bg-current opacity-20"></div>
            
            {isRevealed && artist.socials && (
              <div className="flex gap-3">
                {artist.socials.spotify && (
                  <a href={artist.socials.spotify} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center hover:bg-black hover:text-red-600 transition-colors">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.84.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.24 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.6.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.239.54-.959.72-1.559.3z"/></svg>
                  </a>
                )}
                {artist.socials.instagram && (
                  <a href={artist.socials.instagram} target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full border-2 border-black flex items-center justify-center hover:bg-black hover:text-red-600 transition-colors">
                    <Instagram size={20} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

      </div>
    </motion.div>
  );
}

export function Lineup() {
  // Filtra apenas os artistas que possuem um nome preenchido no site-config
  const validArtists = siteConfig.artists.filter(artist => artist.name && artist.name.trim() !== "");

  return (
    <section id="lineup" className="py-32 bg-black text-white relative border-b border-red-900/20 overflow-hidden">
      
      {/* BACKGROUND: MALHA ONDULADA E DISTORCIDA */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="wavyMeshLineup">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="40" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <pattern id="linesLineup" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 0 20 L 40 20" fill="none" stroke="#dc2626" strokeWidth="0.5" />
            <path d="M 20 0 L 20 40" fill="none" stroke="#dc2626" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#linesLineup)" filter="url(#wavyMeshLineup)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
      </div>

      {/* Texto de Fundo Gigante (Decorativo) */}
      <div className="absolute top-20 left-0 w-full overflow-hidden pointer-events-none opacity-[0.03] select-none z-0">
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

        {/* Grid Empilhado e Simétrico (md:grid-cols-2 força o 2x2x2 igualado) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {validArtists.map((artist, index) => (
            <ArtistCard key={index} artist={artist} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
}