"use client";

import { Ticket, CalendarPlus } from "lucide-react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useState } from "react";

export function MobileStickyBar() {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);

  // Só aparece depois de rolar um pouco (passar do Hero)
  useMotionValueEvent(scrollY, "change", (latest) => {
    setVisible(latest > 500);
  });

  // Função para gerar link do Google Calendar
  const addToCalendar = () => {
    const event = {
      text: "FABRIKA - Underground",
      dates: "20261207T220000/20261208T060000", // Formato YYYYMMDDTHHmmss
      details: "Local Secreto. Ingressos comprados.",
      location: "Fortaleza, CE",
    };
    window.open(`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${event.text}&dates=${event.dates}&details=${event.details}&location=${event.location}`, "_blank");
  };

  if (!visible) return null;

  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 z-[60] bg-black border-t border-red-900/50 p-4 md:hidden flex gap-3"
    >
      <button 
        onClick={addToCalendar}
        className="flex-1 bg-zinc-900 text-white font-mono text-xs font-bold uppercase py-3 border border-zinc-700 flex flex-col items-center justify-center gap-1 active:scale-95 transition-transform"
      >
        <CalendarPlus className="w-4 h-4 text-zinc-400" />
        Save Date
      </button>
      
      <a 
        href="#tickets"
        className="flex-[2] bg-red-600 text-white font-black uppercase text-sm py-3 flex flex-col items-center justify-center gap-1 shadow-[0_0_20px_rgba(220,38,38,0.4)] active:scale-95 transition-transform"
      >
        <Ticket className="w-4 h-4 animate-pulse" />
        COMPRAR AGORA
      </a>
    </motion.div>
  );
}