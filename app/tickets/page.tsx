"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { siteConfig } from "@/config/site-config";
import { Tickets } from "@/components/sections/Tickets";
import { Lock, AlertOctagon } from "lucide-react";

export default function TicketsPage() {
  const [isLocked, setIsLocked] = useState(true);
  const [isChecking, setIsChecking] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Verifica a data configurada na Hero
    const target = new Date(siteConfig.hero.targetDate).getTime();
    const now = new Date().getTime();
    
    if (now >= target) {
      setIsLocked(false);
    }
    setIsChecking(false);
  }, []);

  if (isChecking) {
    return <div className="min-h-screen bg-black flex items-center justify-center font-mono text-red-600 animate-pulse text-xs tracking-widest">VERIFYING_CLEARANCE...</div>;
  }

  // TELA DE ACESSO NEGADO (Se tentar aceder antes do tempo)
  if (isLocked) {
    return (
      <div className="min-h-screen bg-black flex flex-col items-center justify-center relative overflow-hidden text-center px-6">
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay z-0"></div>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(transparent,transparent_2px,rgba(220,38,38,0.05)_2px,rgba(220,38,38,0.05)_4px)] pointer-events-none"></div>

        <div className="relative z-10 flex flex-col items-center border border-red-900/50 bg-red-950/20 p-12 backdrop-blur-sm shadow-[0_0_50px_rgba(220,38,38,0.2)]">
          <AlertOctagon className="w-16 h-16 text-red-600 mb-6 animate-pulse" />
          <h1 className="text-4xl md:text-5xl font-black text-white uppercase tracking-[0.2em] mb-4">
            Acesso <span className="text-red-600">Negado</span>
          </h1>
          <p className="text-zinc-400 font-mono text-sm max-w-md mb-8 leading-relaxed">
            [ ERROR: PORTAL_LOCKED ] <br />
            A bilheteira encontra-se selada. A autorização de acesso só será concedida quando a contagem decrescente do sistema central chegar a zero.
          </p>
          <button 
            onClick={() => router.push('/')}
            className="flex items-center gap-2 border border-red-600 bg-black text-white px-8 py-4 hover:bg-red-600 hover:text-black transition-colors duration-300 font-black uppercase tracking-widest text-xs"
          >
            <Lock className="w-4 h-4" /> Retornar à Base
          </button>
        </div>
      </div>
    );
  }

  // SE ESTIVER LIBERADO, MOSTRA A SEÇÃO NORMALMENTE
  return (
    <main className="bg-black min-h-screen pt-20">
      <Tickets />
    </main>
  );
}