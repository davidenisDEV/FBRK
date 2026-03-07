"use client";

import { useState, useEffect, useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ShoppingBag, ArrowUpRight, Terminal, Plus, Minus, Send, X } from "lucide-react";
import { siteConfig } from "@/config/site-config";

// --- FRAGMENTOS DE VIDRO ---
const glassFragments = [
  { id: 1, w: 140, h: 160, top: '5%', left: '10%', rotate: 15, clip: 'polygon(0% 10%, 100% 0%, 90% 100%, 10% 90%)', speed: 9 },
  { id: 2, w: 200, h: 180, top: '35%', left: '80%', rotate: -25, clip: 'polygon(10% 0%, 100% 20%, 80% 100%, 0% 80%)', speed: 14 },
  { id: 3, w: 100, h: 120, top: '65%', left: '15%', rotate: 35, clip: 'polygon(20% 0%, 100% 10%, 90% 100%, 0% 90%)', speed: 11 },
  { id: 4, w: 160, h: 140, top: '80%', left: '75%', rotate: -15, clip: 'polygon(0% 20%, 100% 0%, 80% 100%, 10% 90%)', speed: 10 },
];

// --- ITEM 6: COMPONENTE DE PREÇO CRIPTOGRAFADO ---
function ScramblePrice({ price, isHovered }: { price: string, isHovered: boolean }) {
  const [display, setDisplay] = useState("R$ 00,00");

  useEffect(() => {
    if (isHovered) {
      let iteration = 0;
      const chars = "0123456789$#X%";
      const interval = setInterval(() => {
        setDisplay(price.split("").map((char, index) => {
          if (index < iteration) return char;
          if (char === " ") return " ";
          return chars[Math.floor(Math.random() * chars.length)];
        }).join(""));

        if (iteration >= price.length) clearInterval(interval);
        iteration += 1/2; 
      }, 30);
      return () => clearInterval(interval);
    } else {
      setDisplay("R$ ##,##");
    }
  }, [isHovered, price]);

  return <span className={`font-mono font-bold transition-colors ${isHovered ? 'text-white' : 'text-red-600 animate-pulse'}`}>{display}</span>;
}

// --- CARD DO PRODUTO INDIVIDUAL COM O TERMINAL ---
function ProductCard({ product, index }: { product: any, index: number }) {
  const [isHovered, setIsHovered] = useState(false);
  const [showTerminal, setShowTerminal] = useState(false);
  const [selectedSize, setSelectedSize] = useState(product.sizes[0]);
  const [quantity, setQuantity] = useState(1);

  const isSoldOut = product.status === "SOLD_OUT";
  const isLimited = product.status === "LIMITED";

  const handlePurchase = () => {
    const msg = `⚡ *SYSTEM REQUEST: MERCH* ⚡\n\n*Item:* ${product.name}\n*Tamanho:* ${selectedSize}\n*Quantidade:* ${quantity}\n*Valor:* ${product.price}\n\nAguardando confirmação de disponibilidade no terminal.`;
    window.open(`https://wa.me/${siteConfig.business.whatsapp}?text=${encodeURIComponent(msg)}`, "_blank");
    setShowTerminal(false);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => { setIsHovered(false); setShowTerminal(false); }}
      className="group relative flex flex-col bg-zinc-950/30 backdrop-blur-2xl border border-white/10 p-4 shadow-[0_0_30px_rgba(0,0,0,0.8)] overflow-hidden transform-gpu z-10"
    >
      <div className="absolute inset-0 bg-gradient-to-b from-red-600/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

      <div className={`relative aspect-[4/5] overflow-hidden bg-black border border-white/5 transition-all duration-500 ${isHovered ? 'border-red-600/50 shadow-[0_0_30px_rgba(220,38,38,0.2)]' : ''}`}>
        
        {(isLimited || isSoldOut) && (
          <div className="absolute top-3 right-3 z-30 flex items-center justify-center w-14 h-14 bg-[conic-gradient(from_90deg,transparent,#ffffff,#dc2626,transparent)] rounded-full shadow-[0_0_15px_rgba(255,255,255,0.2)] animate-[spin_4s_linear_infinite]">
            <div className="absolute inset-[2px] bg-black rounded-full flex items-center justify-center animate-[spin_4s_linear_infinite_reverse]">
              <span className={`text-[8px] font-black uppercase tracking-widest text-center leading-tight ${isSoldOut ? 'text-zinc-500' : 'text-white'}`}>
                {isSoldOut ? "Sold\nOut" : "Ltd\nEd"}
              </span>
            </div>
          </div>
        )}

        <img 
          src={product.image} 
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${isSoldOut ? 'grayscale opacity-40' : 'grayscale group-hover:grayscale-0'}`}
        />

        {isHovered && !isSoldOut && (
          <div className="absolute top-0 left-0 w-full h-1 bg-red-500/50 shadow-[0_0_20px_#dc2626] z-20 animate-[scan_2s_ease-in-out_infinite]"></div>
        )}
      </div>

      <div className="mt-6 flex justify-between items-start relative z-10 min-h-[60px]">
        <h3 className="text-sm font-bold font-mono text-zinc-300 group-hover:text-white transition-colors max-w-[65%] uppercase">
          {product.name}
        </h3>
        <div className="text-lg">
          <ScramblePrice price={product.price} isHovered={isHovered} />
        </div>
      </div>

      <div className="mt-4 relative h-14 w-full z-10 overflow-hidden">
        <div className={`absolute inset-0 transition-transform duration-300 ${showTerminal ? '-translate-y-full' : 'translate-y-0'}`}>
          <button 
            disabled={isSoldOut}
            onClick={() => setShowTerminal(true)}
            className={`w-full h-full font-black uppercase flex items-center justify-center gap-2 border transition-all duration-300 ${
              isSoldOut 
              ? 'bg-zinc-900 border-zinc-800 text-zinc-700 cursor-not-allowed' 
              : 'bg-white border-white text-black hover:bg-red-600 hover:text-white hover:border-red-600 shadow-lg'
            }`}
          >
            {isSoldOut ? <X className="w-4 h-4" /> : <ShoppingBag className="w-4 h-4" />}
            {isSoldOut ? 'Indisponível' : 'Obter Credencial'}
          </button>
        </div>

        <div className={`absolute inset-0 bg-zinc-900 border border-red-600 flex items-center justify-between px-2 transition-transform duration-300 ${showTerminal ? 'translate-y-0' : 'translate-y-full'}`}>
          <div className="flex items-center gap-1">
            {product.sizes.map((size: string) => (
              <button 
                key={size}
                onClick={() => setSelectedSize(size)}
                className={`w-8 h-8 font-mono text-xs font-bold transition-all ${selectedSize === size ? 'bg-red-600 text-white shadow-[0_0_10px_#dc2626]' : 'bg-black text-zinc-500 hover:text-white'}`}
              >
                {size}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 bg-black px-1 border border-zinc-800">
            <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-zinc-500 hover:text-white"><Minus className="w-3 h-3" /></button>
            <span className="font-mono text-xs font-bold w-4 text-center">{quantity}</span>
            <button onClick={() => setQuantity(quantity + 1)} className="text-zinc-500 hover:text-white"><Plus className="w-3 h-3" /></button>
          </div>

          <button 
            onClick={handlePurchase}
            className="w-8 h-8 bg-white text-black hover:bg-green-500 hover:text-white flex items-center justify-center transition-colors"
          >
            <Send className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

export function Merch() {
  const { merch } = siteConfig;
  
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"] 
  });

  const yFallFast = useTransform(scrollYProgress, [0, 1], ["-10%", "80%"]);
  const yFallSlow = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  return (
    <section ref={containerRef} id="merch" className="py-32 bg-black text-white relative overflow-hidden border-t border-zinc-900">
      
      {/* BACKGROUND: MALHA ONDULADA E DISTORCIDA */}
      <div className="absolute inset-0 opacity-20 pointer-events-none z-0">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <filter id="wavyMeshMerch">
            <feTurbulence type="fractalNoise" baseFrequency="0.015" numOctaves="3" result="noise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="40" xChannelSelector="R" yChannelSelector="G" />
          </filter>
          <pattern id="linesMerch" width="40" height="40" patternUnits="userSpaceOnUse">
            <path d="M 0 20 L 40 20" fill="none" stroke="#dc2626" strokeWidth="0.5" />
            <path d="M 20 0 L 20 40" fill="none" stroke="#dc2626" strokeWidth="0.5" />
          </pattern>
          <rect width="100%" height="100%" fill="url(#linesMerch)" filter="url(#wavyMeshMerch)" />
        </svg>
        <div className="absolute inset-0 bg-gradient-to-b from-black via-transparent to-black"></div>
      </div>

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

      <div className="container mx-auto px-6 relative z-10">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4 border-b border-white/5 pb-8 bg-zinc-950/80 backdrop-blur-sm p-6 shadow-2xl">
          <div className="flex items-center gap-4">
            <Terminal className="w-8 h-8 text-red-600 animate-pulse hidden md:block" />
            <div>
              <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-2 drop-shadow-lg">
                Wear The <span className="text-transparent stroke-zinc-700" style={{ WebkitTextStroke: '1px #52525b' }}>Code.</span>
              </h2>
              <p className="text-red-500 font-mono text-xs tracking-widest uppercase bg-red-950/20 px-2 py-0.5 border border-red-900/30 w-fit">
                &gt; Coleção Limitada. Inventário Físico.
              </p>
            </div>
          </div>
          <a href="#" className="flex items-center gap-2 text-zinc-500 hover:text-white transition-colors text-sm font-mono uppercase tracking-widest group">
            Ver coleção completa <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-12 perspective-[1000px]">
          {merch.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

      </div>
      
      <style dangerouslySetInlineStyle={{__html: `
        @keyframes scan {
          0% { top: 0%; opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { top: 100%; opacity: 0; }
        }
      `}} />
    </section>
  );
}