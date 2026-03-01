"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Lock, BellRing } from "lucide-react";

export function Hero() {
  // Controle de hidratação do Next.js para evitar erros no relógio
  const [isMounted, setIsMounted] = useState(false);
  
  // Estado da contagem regressiva
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  useEffect(() => {
    setIsMounted(true);
    // Defina a data alvo para a abertura do lote secreto (ex: 7 dias a partir de hoje)
    const targetDate = new Date();
    targetDate.setDate(targetDate.getDate() + 7);
    targetDate.setHours(20, 0, 0, 0); // 20:00 da noite

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate.getTime() - now;

      if (distance < 0) {
        clearInterval(interval);
        return;
      }

      setTimeLeft({
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000)
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex items-center pt-20 pb-20 overflow-hidden bg-black text-white border-b border-red-900/30">
      
      {/* Grid Vermelho Sangue ao fundo */}
      <div className="absolute inset-0 -z-10 h-full w-full opacity-30">
        <div className="absolute inset-0 h-full w-full bg-[linear-gradient(to_right,#FF000030_1px,transparent_1px),linear-gradient(to_bottom,#FF000030_1px,transparent_1px)] bg-[size:40px_40px] animate-grid [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center"
          >
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-sm bg-red-600/10 border border-red-500/30 text-red-500 text-xs md:text-sm font-bold tracking-[0.2em] uppercase mb-8">
              <Lock className="w-4 h-4" /> Local Secreto: Acesso Restrito
            </div>

            <h1 className="glitch-text text-[8vw] leading-[0.85] font-black text-white uppercase tracking-tighter mb-6 mix-blend-difference" data-text="A FABRIKA VAI ABRIR.">
              A FABRIKA <br />
              <span className="text-red-600">VAI ABRIR.</span>
            </h1>
            
            
            <p className="text-slate-400 text-lg md:text-xl mb-12 max-w-2xl font-medium tracking-wide">
              Prepare-se para a experiência audiovisual mais imersiva de Fortaleza. 
              Vendas secretas exclusivas liberadas em:
            </p>
          </motion.div>

          {/* Relógio da Contagem Regressiva */}
          {isMounted && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="grid grid-cols-4 gap-4 md:gap-8 mb-12 w-full max-w-3xl"
            >
              {[
                { label: 'DIAS', value: timeLeft.days },
                { label: 'HORAS', value: timeLeft.hours },
                { label: 'MINUTOS', value: timeLeft.minutes },
                { label: 'SEGUNDOS', value: timeLeft.seconds },
              ].map((time, i) => (
                <div key={i} className="flex flex-col items-center p-4 bg-zinc-950 border border-red-900/50 rounded-lg shadow-[0_0_30px_rgba(220,38,38,0.1)] relative overflow-hidden group">
                  <div className="absolute top-0 left-0 w-full h-1 bg-red-600 transform origin-left transition-transform duration-1000"></div>
                  <span className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-2 font-mono">
                    {time.value.toString().padStart(2, '0')}
                  </span>
                  <span className="text-xs md:text-sm text-red-500 font-bold tracking-[0.2em] uppercase">
                    {time.label}
                  </span>
                </div>
              ))}
            </motion.div>
          )}

          {/* Botão de Captura de Lead (Alerta VIP) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <button className="inline-flex justify-center items-center gap-3 px-10 py-5 bg-red-600 text-white text-lg font-bold uppercase tracking-widest hover:bg-red-700 hover:scale-105 transition-all shadow-[0_0_40px_rgba(220,38,38,0.4)] relative overflow-hidden group">
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full duration-700"></span>
              <BellRing className="w-6 h-6 animate-pulse" /> 
              Me avise quando liberar
            </button>
            <p className="text-zinc-500 text-xs mt-4 tracking-widest uppercase">
              Lotes limitados. Sujeito à lotação.
            </p>
          </motion.div>

        </div>
      </div>
    </section>
  );
}