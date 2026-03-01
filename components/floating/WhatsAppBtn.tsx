"use client";

import { useState } from "react";
import { MessageSquare, X, Ticket, Gem } from "lucide-react";
import { siteConfig } from "@/config/site-config";
import { cn } from "@/lib/utils";

export function WhatsAppBtn() {
  const [isOpen, setIsOpen] = useState(false);

  const openWhatsApp = (msg: string) => {
    const url = `https://wa.me/${siteConfig.business.whatsapp}?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end font-sans">
      
      {/* Menu Rápido */}
      {isOpen && (
        <div className="mb-4 w-64 bg-zinc-900 rounded-lg shadow-2xl border border-zinc-800 overflow-hidden animate-in slide-in-from-bottom-5">
          <div className="bg-red-600 p-3 text-white font-bold text-sm uppercase tracking-wider text-center">
            Suporte Oficial
          </div>
          
          <div className="p-2 flex flex-col gap-1">
            <button 
              onClick={() => openWhatsApp("Olá, tenho interesse em reservar um Camarote/Backstage.")}
              className="flex items-center gap-3 w-full p-3 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors text-left rounded"
            >
              <Gem className="w-4 h-4 text-red-500" /> Reservar Camarote
            </button>
            <button 
              onClick={() => openWhatsApp("Olá, estou com dúvidas sobre a compra de ingressos.")}
              className="flex items-center gap-3 w-full p-3 text-sm text-zinc-300 hover:bg-zinc-800 hover:text-white transition-colors text-left rounded"
            >
              <Ticket className="w-4 h-4 text-red-500" /> Dúvidas Ingressos
            </button>
          </div>
        </div>
      )}

      {/* Botão Trigger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex items-center justify-center w-14 h-14 rounded-full shadow-[0_0_20px_rgba(220,38,38,0.4)] transition-all duration-300 hover:scale-110 border border-red-600/30",
          isOpen ? "bg-zinc-900 text-white" : "bg-red-600 text-white"
        )}
      >
        {isOpen ? <X className="h-6 w-6" /> : <MessageSquare className="h-6 w-6" />}
        
        {/* Ping de Notificação */}
        {!isOpen && (
          <span className="absolute top-0 right-0 flex h-3 w-3">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500 border border-black"></span>
          </span>
        )}
      </button>
    </div>
  );
}