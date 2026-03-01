"use client";

import { useState, useEffect } from "react";
import { AlertTriangle } from "lucide-react";

export function WarningModal() {
  const [accepted, setAccepted] = useState(false);

  useEffect(() => {
    // Verifica se já aceitou antes (opcional, comente para mostrar sempre)
    const hasAccepted = sessionStorage.getItem("fabrika_warning");
    if (hasAccepted) setAccepted(true);
  }, []);

  const handleAccept = () => {
    setAccepted(true);
    sessionStorage.setItem("fabrika_warning", "true");
  };

  if (accepted) return null;

  return (
    <div className="fixed inset-0 z-[99999] bg-black flex items-center justify-center p-4">
      <div className="max-w-md w-full border-2 border-red-600 bg-zinc-950 p-8 text-center relative overflow-hidden">
        {/* Fundo Piscante Sutil */}
        <div className="absolute inset-0 bg-red-600/5 animate-pulse pointer-events-none"></div>

        <AlertTriangle className="w-16 h-16 text-red-600 mx-auto mb-6" />
        
        <h2 className="text-3xl font-black text-white uppercase mb-4 tracking-tighter">
          Aviso de Segurança
        </h2>
        
        <p className="text-zinc-400 font-mono text-sm mb-8 leading-relaxed">
          Este site e o evento contêm luzes estroboscópicas intensas e padrões visuais rápidos que podem desencadear convulsões em pessoas com epilepsia fotossensível.
        </p>

        <button 
          onClick={handleAccept}
          className="w-full bg-white text-black font-black uppercase py-4 hover:bg-red-600 hover:text-white transition-all tracking-widest text-sm border-2 border-transparent hover:border-white"
        >
          [ ACEITO O RISCO ]
        </button>
      </div>
    </div>
  );
}