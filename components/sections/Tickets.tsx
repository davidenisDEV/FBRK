"use client";

import { motion } from "framer-motion";
import { Ticket, Check, X, ArrowRight, Zap } from "lucide-react";

const batches = [
  {
    id: 1,
    name: "LOTE PROMOCIONAL (EARLY BIRD)",
    price: "R$ 60,00",
    status: "SOLD_OUT",
    features: ["Acesso Pista", "Copo Eco Grátis"]
  },
  {
    id: 2,
    name: "2º LOTE (GENERAL ACCESS)",
    price: "R$ 90,00",
    status: "SELLING_FAST", // Vendendo Rápido
    features: ["Acesso Pista", "Bar Exclusivo"]
  },
  {
    id: 3,
    name: "BACKSTAGE / VIP (LIMITED)",
    price: "R$ 250,00",
    status: "AVAILABLE",
    features: ["Acesso ao Palco", "Banheiros Premium", "Bar Exclusivo", "Kit FABRIKA"]
  }
];

export function Tickets() {
  return (
    <section id="tickets" className="py-24 bg-zinc-950 text-white border-b border-red-900/20 relative overflow-hidden">
      
      {/* Background Decorativo */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-5xl">
        <div className="mb-16 text-center">
          <h2 className="text-5xl md:text-7xl font-black uppercase tracking-tighter mb-4">
            Garanta seu <span className="text-red-600">Acesso</span>
          </h2>
          <p className="text-zinc-500 font-mono text-sm tracking-widest uppercase">
            Capacidade limitada a 800 pessoas. Não haverá venda na porta.
          </p>
        </div>

        <div className="grid gap-6">
          {batches.map((batch, index) => (
            <motion.div
              key={batch.id}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={`relative border-2 p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 transition-all ${
                batch.status === "SOLD_OUT" 
                ? "border-zinc-800 bg-zinc-900/50 opacity-60 grayscale" 
                : "border-zinc-700 bg-zinc-900 hover:border-red-600 hover:shadow-[0_0_30px_rgba(220,38,38,0.2)]"
              }`}
            >
              {/* STATUS SOLD OUT (Risco) */}
              {batch.status === "SOLD_OUT" && (
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-20">
                  <div className="bg-red-600 text-black font-black text-3xl md:text-5xl uppercase tracking-widest -rotate-6 px-10 py-2 border-4 border-black shadow-xl">
                    ESGOTADO
                  </div>
                </div>
              )}

              {/* Informações do Lote */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-2">
                  <h3 className="text-xl md:text-2xl font-black italic uppercase tracking-wider text-white">
                    {batch.name}
                  </h3>
                  {batch.status === "SELLING_FAST" && (
                    <span className="flex items-center gap-1 text-[10px] font-bold bg-red-600 text-white px-2 py-0.5 rounded-full animate-pulse">
                      <Zap className="w-3 h-3 fill-white" /> ÚLTIMAS UNIDADES
                    </span>
                  )}
                </div>
                
                <ul className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-1 text-zinc-400 text-xs font-mono uppercase">
                  {batch.features.map((feat, i) => (
                    <li key={i} className="flex items-center gap-1">
                      <Check className="w-3 h-3 text-red-600" /> {feat}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Preço e Botão */}
              <div className="flex flex-col items-center md:items-end gap-3 min-w-[200px]">
                <div className="text-3xl md:text-4xl font-black text-white tracking-tighter">
                  {batch.price}
                </div>
                
                <button 
                  disabled={batch.status === "SOLD_OUT"}
                  className={`flex items-center gap-2 px-8 py-3 font-bold uppercase tracking-wider transition-all w-full justify-center ${
                    batch.status === "SOLD_OUT"
                    ? "bg-zinc-800 text-zinc-500 cursor-not-allowed"
                    : "bg-white text-black hover:bg-red-600 hover:text-white"
                  }`}
                >
                  {batch.status === "SOLD_OUT" ? (
                    <> <X className="w-5 h-5" /> Indisponível </>
                  ) : (
                    <> <Ticket className="w-5 h-5" /> Comprar Agora <ArrowRight className="w-4 h-4" /> </>
                  )}
                </button>
              </div>

            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 text-center">
          <p className="text-zinc-600 text-xs">
            * Ao comprar, você concorda com os termos de uso e política de privacidade. 
            É obrigatória a apresentação de documento com foto na entrada.
          </p>
        </div>

      </div>
    </section>
  );
}