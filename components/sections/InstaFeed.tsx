"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Instagram, Activity } from "lucide-react";
import { siteConfig } from "@/config/site-config";

// --- FRAGMENTOS DE VIDRO ---
const glassFragments = [
  { id: 1, w: 140, h: 160, top: '5%', left: '10%', rotate: 15, clip: 'polygon(0% 10%, 100% 0%, 90% 100%, 10% 90%)', speed: 9 },
  { id: 2, w: 200, h: 180, top: '35%', left: '80%', rotate: -25, clip: 'polygon(10% 0%, 100% 20%, 80% 100%, 0% 80%)', speed: 14 },
  { id: 3, w: 100, h: 120, top: '65%', left: '15%', rotate: 35, clip: 'polygon(20% 0%, 100% 10%, 90% 100%, 0% 90%)', speed: 11 },
  { id: 4, w: 160, h: 140, top: '80%', left: '75%', rotate: -15, clip: 'polygon(0% 20%, 100% 0%, 80% 100%, 10% 90%)', speed: 10 },
];

export function InstaFeed() {
  const { instaFeed } = siteConfig;

  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"] 
  });

  const yFallFast = useTransform(scrollYProgress, [0, 1], ["-10%", "80%"]);
  const yFallSlow = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section ref={containerRef} className="pt-32 bg-black border-t border-zinc-900 overflow-hidden relative">
      
      {/* BACKGROUND: MALHA ONDULADA E DISTORCIDA */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="wavyMeshInsta">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="40" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <pattern id="linesInsta" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 0 20 L 40 20" fill="none" stroke="#dc2626" strokeWidth="0.5" />
            <path d="M 20 0 L 20 40" fill="none" stroke="#dc2626" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#linesInsta)" filter="url(#wavyMeshInsta)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
      </div>

      {/* OVERLAY DE SCANLINES (Para manter a vibe de CFTV/Câmera) */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-scanline z-0"></div>

      {/* FRAGMENTOS DE VIDRO CAINDO COM O SCROLL (PARALLAX) */}
      {glassFragments.map((frag, i) => (
        <motion.div
          key={frag.id}
          style={{
            width: frag.w, height: frag.h, left: frag.left, top: frag.top,
            clipPath: frag.clip,
            y: i % 2 === 0 ? yFallFast : yFallSlow,
          }}
          animate={{ rotateX: [0, 30, 0], rotateY: [0, -30, 0], rotateZ: [frag.rotate, frag.rotate + 15, frag.rotate] }}
          transition={{ duration: frag.speed, repeat: Infinity, ease: "easeInOut" }}
          className="absolute backdrop-blur-xl bg-white/[0.02] border border-white/10 shadow-[0_0_30px_rgba(255,255,255,0.03)] pointer-events-none z-0"
        />
      ))}

      <div className="container mx-auto px-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 relative z-10 bg-zinc-950/80 backdrop-blur-sm p-6 shadow-2xl">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <Activity className="w-6 h-6 text-red-600 animate-pulse" />
            <span className="font-mono text-xs text-red-500 tracking-[0.3em] uppercase">Monitoramento Ao Vivo</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white uppercase tracking-tighter">
            #FBRK<span className="text-zinc-600">_CCTV</span>
          </h2>
        </div>
        <a 
          href={instaFeed.url} 
          target="_blank" rel="noreferrer"
          className="flex items-center gap-2 bg-red-600/10 border border-red-600/30 px-4 py-2 text-red-500 hover:bg-red-600 hover:text-white transition-all font-mono text-xs font-bold uppercase tracking-widest"
        >
          <Instagram className="w-4 h-4" /> {instaFeed.username}
        </a>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        {/* GRID ASSIMÉTRICO (BENTO) */}
        <div className="grid grid-cols-1 md:grid-cols-4 md:grid-rows-2 gap-4 auto-rows-fr">
          {instaFeed.posts.map((post, i) => {
            const isLarge = i === 0;

            return (
              <motion.a
                key={post.id}
                href={instaFeed.url}
                target="_blank"
                rel="noreferrer"
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className={`group relative overflow-hidden bg-black border border-zinc-800 flex flex-col justify-center items-center ${
                  isLarge ? "md:col-span-2 md:row-span-2 aspect-square md:aspect-auto h-full min-h-[300px]" : "col-span-1 row-span-1 aspect-square"
                }`}
              >
                <img 
                  src={post.image} 
                  alt="Feed Post" 
                  className="absolute inset-0 w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700"
                />

                <div className="absolute inset-0 pointer-events-none bg-[repeating-linear-gradient(transparent,transparent_2px,rgba(0,0,0,0.3)_2px,rgba(0,0,0,0.3)_4px)] opacity-50"></div>

                <div className="absolute top-4 left-4 w-6 h-6 border-t-2 border-l-2 border-white/50 transition-colors group-hover:border-red-500"></div>
                <div className="absolute top-4 right-4 w-6 h-6 border-t-2 border-r-2 border-white/50 transition-colors group-hover:border-red-500"></div>
                <div className="absolute bottom-4 left-4 w-6 h-6 border-b-2 border-l-2 border-white/50 transition-colors group-hover:border-red-500"></div>
                <div className="absolute bottom-4 right-4 w-6 h-6 border-b-2 border-r-2 border-white/50 transition-colors group-hover:border-red-500"></div>

                <div className="absolute top-6 right-8 flex items-center gap-2 text-white/50 group-hover:text-red-500 font-mono text-[10px] tracking-widest transition-colors">
                  <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse"></span> REC
                </div>
                
                <div className="absolute bottom-6 left-8 font-mono text-[10px] text-white/50 tracking-widest group-hover:text-white transition-colors">
                  CAM_0{i + 1} // LIVE
                </div>

                <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-center items-center text-center p-6">
                  <div className="border border-red-600/30 bg-red-950/40 backdrop-blur-sm p-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-300 shadow-[0_0_30px_rgba(220,38,38,0.2)]">
                    <p className="font-mono text-red-500 text-[10px] mb-3 uppercase tracking-widest border-b border-red-600/30 pb-2">
                      &gt; DATA RECOVERED
                    </p>
                    <p className="font-mono text-white text-lg md:text-xl font-bold uppercase tracking-wider mb-1">
                      &gt; LIKES: {post.likes}
                    </p>
                    <p className="font-mono text-zinc-300 text-sm uppercase tracking-wider mb-4">
                      &gt; CMMTS: {post.comments}
                    </p>
                    <p className="font-mono text-zinc-500 text-[10px] uppercase tracking-widest bg-black px-2 py-1 inline-block">
                      STATUS: {post.status}
                    </p>
                  </div>
                </div>

              </motion.a>
            );
          })}
        </div>
      </div>

      <a 
        href={instaFeed.url} 
        target="_blank" 
        rel="noreferrer"
        className="block mt-24 w-full h-20 md:h-24 relative group overflow-hidden border-y border-red-600 z-10"
      >
        <div className="absolute inset-0 bg-[repeating-linear-gradient(45deg,#000000,#000000_20px,#dc2626_20px,#dc2626_40px)] opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
        <div className="absolute inset-0 bg-black/80 group-hover:bg-black/40 transition-colors duration-500 flex items-center overflow-hidden">
          <div className="flex animate-marquee whitespace-nowrap min-w-max">
            {[...Array(6)].map((_, i) => (
              <span key={i} className="font-black text-white uppercase tracking-[0.3em] text-xl md:text-3xl px-8 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]">
                /// FOLLOW US ON INSTAGRAM: {instaFeed.username} ///
              </span>
            ))}
          </div>
        </div>
      </a>

    </section>
  );
}