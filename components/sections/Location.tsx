"use client";

import { motion } from "framer-motion";
import { MapPin, Navigation, AlertTriangle, Car, Map as MapIcon, ArrowUpRight } from "lucide-react";

export function Location() {
  return (
    <section id="locations" className="relative py-24 bg-black overflow-hidden border-t border-zinc-900">
      
      <div className="container mx-auto px-0 md:px-6 relative z-10 max-w-6xl">
        
        {/* Container Principal Brutalista com Borda */}
        <div className="border-y md:border border-zinc-800 bg-zinc-950">
          
          <div className="grid md:grid-cols-2">
            
            {/* Lado Esquerdo: Infos do Local */}
            <div className="p-8 md:p-12 flex flex-col justify-center border-b md:border-b-0 md:border-r border-zinc-800">
              <div className="flex items-center gap-2 text-yellow-500 mb-6 font-mono text-xs tracking-widest bg-yellow-500/10 w-fit px-3 py-1 border border-yellow-500/20">
                <AlertTriangle className="w-3 h-3" /> ZONA INDUSTRIAL
              </div>
              
              <h2 className="text-5xl md:text-6xl font-black text-white uppercase leading-[0.9] mb-6">
                HANGAR <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-red-900">44</span>.
              </h2>
              
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed mb-8 border-l-2 border-red-900 pl-4">
                Estrutura bruta. 2.000m² de concreto e aço. 
                O ponto de encontro para quem busca o verdadeiro som.
                Estacionamento privativo e segurança armada.
              </p>

              <div className="space-y-4 font-mono text-xs md:text-sm text-zinc-500">
                <div className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-red-600" />
                  <span>AV. INDUSTRIAL, 000 - ZONA NORTE, FORTALEZA</span>
                </div>
                <div className="flex items-center gap-3">
                  <Navigation className="w-4 h-4 text-red-600" />
                  <span>COORD: 3°43'S 38°32'W (GPS)</span>
                </div>
              </div>
            </div>

            {/* Lado Direito: MAPA Visual */}
            <div className="relative h-[300px] md:h-auto bg-zinc-900 group overflow-hidden">
              {/* Filtro visual no mapa (Invertido/Escuro) */}
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d63697.64395358052!2d-38.5902469492167!3d-3.7901174987515124!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x7c74c3f46747189%3A0x6d90d801551a892b!2sFortaleza%2C%20CE!5e0!3m2!1spt-BR!2sbr!4v1708890000000!5m2!1spt-BR!2sbr"
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) contrast(85%)" }} 
                allowFullScreen 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="opacity-70 group-hover:opacity-100 transition-opacity duration-700"
              ></iframe>
              
              {/* Overlay Interativo */}
              <div className="absolute inset-0 pointer-events-none border-[0.5px] border-white/5 bg-[linear-gradient(45deg,transparent_25%,rgba(255,0,0,0.05)_50%,transparent_75%,transparent_100%)] bg-[length:20px_20px]"></div>
              
              <div className="absolute top-4 right-4 bg-black/80 px-3 py-1 text-[10px] font-mono text-red-500 border border-red-900/50 uppercase tracking-widest animate-pulse">
                Live Location
              </div>
            </div>

          </div>

          {/* BARRA DE AÇÃO (Botões Integrados ao Container) */}
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-zinc-800">
            
            {/* Botão UBER */}
            <a 
              href="https://m.uber.com/ul/?action=setPickup&client_id=YOUR_CLIENT_ID&pickup=my_location&dropoff[formatted_address]=Fortaleza%2C%20CE" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 py-6 bg-zinc-900 hover:bg-white hover:text-black text-white transition-all group border-b md:border-b-0 border-zinc-800 md:border-r"
            >
              <Car className="w-6 h-6 text-zinc-400 group-hover:text-black transition-colors" />
              <div className="flex flex-col items-start">
                <span className="font-black uppercase tracking-wider text-sm">Ir de Uber</span>
                <span className="text-[10px] font-mono text-zinc-500 group-hover:text-zinc-800">Destino Configurado</span>
              </div>
              <ArrowUpRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

            {/* Botão WAZE/MAPS */}
            <a 
              href="https://waze.com/ul?ll=-3.7319,-38.5267&navigate=yes" 
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-3 py-6 bg-zinc-950 hover:bg-red-600 hover:text-white text-zinc-300 transition-all group"
            >
              <MapIcon className="w-6 h-6" />
              <div className="flex flex-col items-start">
                <span className="font-black uppercase tracking-wider text-sm">Abrir no Waze</span>
                <span className="text-[10px] font-mono text-zinc-600 group-hover:text-red-200">Navegação GPS</span>
              </div>
              <ArrowUpRight className="w-4 h-4 ml-2 opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>

          </div>
        </div>

      </div>
    </section>
  );
}