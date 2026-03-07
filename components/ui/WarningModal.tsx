"use client";

import { useState, useEffect } from "react";
import { AlertTriangle } from "lucide-react";

export function WarningModal() {
  const [accepted, setAccepted] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    // Verifica se já aceitou antes na sessão
    const hasAccepted = sessionStorage.getItem("fabrika_warning");
    if (hasAccepted) setAccepted(true);
  }, []);

  const handleAccept = () => {
    setAccepted(true);
    sessionStorage.setItem("fabrika_warning", "true");
    // 📡 DISPARA UM SINAL GLOBAL AVISANDO QUE FOI ACEITO
    window.dispatchEvent(new Event("warningAccepted"));
  };

  // Evita renderizar antes de checar a sessão
  if (!isMounted || accepted) return null;

  return (
    <div className="fixed inset-0 z-[99999] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="max-w-md w-full border-2 border-red-600 bg-zinc-950 p-8 text-center relative overflow-hidden shadow-[0_0_50px_rgba(220,38,38,0.2)]">
        {/* Fundo Piscante Sutil */}
        <div className="absolute inset-0 bg-red-600/5 animate-pulse pointer-events-none"></div>

        <AlertTriangle className="w-16 h-16 text-red-600 mx-auto mb-6" />
        
        <h2 className="text-3xl font-black text-white uppercase mb-4 tracking-tighter">
          Aviso de Segurança
        </h2>
        
        <p className="text-zinc-400 font-mono text-sm mb-8 leading-relaxed relative z-10">
          Este site e o evento contêm luzes estroboscópicas intensas e padrões visuais rápidos que podem desencadear convulsões em pessoas com epilepsia fotossensível.
        </p>

        <button 
          onClick={handleAccept}
          className="relative z-10 w-full bg-red-600 text-white font-black uppercase tracking-widest py-4 hover:bg-white hover:text-black transition-colors"
        >
          Eu Entendo. Acessar.
        </button>
      </div>
    </div>
  );
}