"use client";

import { siteConfig } from "@/config/site-config";
import { Instagram, MapPin, Mail, Music2, ShieldCheck } from "lucide-react";
import Link from "next/link";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-zinc-400 border-t border-zinc-900">
      <div className="container mx-auto px-6 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Marca e Conceito */}
          <div className="space-y-6">
            <h2 className="text-3xl font-black text-white tracking-tighter uppercase">
              FABRIKA<span className="text-red-600">.</span>
            </h2>
            <p className="text-sm text-zinc-500 leading-relaxed font-mono">
              /// UNDERGROUND CULTURE <br/>
              Ressignificando espaços esquecidos através de som e luz.
            </p>
            <div className="flex gap-4">
              <a href="https://instagram.com/fabrika_room" target="_blank" className="w-10 h-10 border border-zinc-800 flex items-center justify-center hover:bg-red-600 hover:text-white hover:border-red-600 transition-all"><Instagram size={18} /></a>
              <a href="#" className="w-10 h-10 border border-zinc-800 flex items-center justify-center hover:bg-red-600 hover:text-white hover:border-red-600 transition-all"><Music2 size={18} /></a>
            </div>
          </div>

          {/* Acesso Rápido */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-widest mb-6 text-xs">Menu</h3>
            <ul className="space-y-3 text-sm font-medium">
              <li><Link href="#hero" className="hover:text-red-500 transition-colors">Início</Link></li>
              <li><Link href="#lineup" className="hover:text-red-500 transition-colors">Line-up</Link></li>
              <li><Link href="#tickets" className="hover:text-red-500 transition-colors">Ingressos</Link></li>
              <li><Link href="#locations" className="hover:text-red-500 transition-colors">Localização</Link></li>
            </ul>
          </div>

          {/* Contato / Info */}
          <div>
            <h3 className="text-white font-bold uppercase tracking-widest mb-6 text-xs">Informações</h3>
            <ul className="space-y-4 text-sm font-mono">
              <li className="flex items-start gap-3">
                <MapPin className="shrink-0 text-red-600" size={16} />
                <span>Local Secreto (Revelado no dia)</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="shrink-0 text-red-600" size={16} />
                <span>contato@fabrika.com</span>
              </li>
            </ul>
          </div>

          {/* Selo Minimalista */}
          <div className="bg-zinc-900/50 p-6 border border-zinc-800">
            <h3 className="text-white font-bold mb-2 flex items-center gap-2 uppercase text-xs tracking-widest">
              <ShieldCheck className="text-red-600 w-4 h-4" /> Secure Ticket
            </h3>
            <p className="text-[10px] text-zinc-600 mb-0 leading-relaxed">
              Plataforma oficial de vendas. Evite cambistas. Apresentação de documento obrigatória.
            </p>
          </div>
        </div>
        
        <div className="border-t border-zinc-900 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-[10px] text-zinc-700 uppercase tracking-widest">
          <p>© {currentYear} FABRIKA ENTRETENIMENTO.</p>
          <p>Designed by David Denis</p>
        </div>
      </div>
    </footer>
  );
}