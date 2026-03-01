"use client";

import { motion } from "framer-motion";
import { ShoppingBag, ArrowUpRight } from "lucide-react";

const products = [
  {
    id: 1,
    name: "T-SHIRT OVERSIZED 'CHAOS'",
    price: "R$ 120,00",
    image: "https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 2,
    name: "HOODIE 'UNDERGROUND' BLACK",
    price: "R$ 280,00",
    image: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=600&auto=format&fit=crop"
  },
  {
    id: 3,
    name: "CAP 'FABRIKA' LOGO",
    price: "R$ 80,00",
    image: "https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=600&auto=format&fit=crop"
  }
];

export function Merch() {
  return (
    <section className="py-24 bg-black text-white border-b border-zinc-900">
      <div className="container mx-auto px-6">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter mb-2">
              Wear The <span className="text-zinc-500">Code.</span>
            </h2>
            <p className="text-red-600 font-mono text-sm tracking-widest uppercase">
              Coleção Limitada. Disponível para retirada no evento.
            </p>
          </div>
          <a href="#" className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors border-b border-zinc-800 pb-1">
            Ver coleção completa <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, index) => (
            <motion.div 
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group cursor-pointer"
            >
              {/* Imagem do Produto */}
              <div className="relative aspect-[4/5] bg-zinc-900 overflow-hidden mb-6 border border-zinc-800 group-hover:border-red-600/30 transition-colors">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                />
                
                {/* Botão Flutuante (Aparece no Hover) */}
                <div className="absolute bottom-0 left-0 w-full p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <button className="w-full bg-white text-black font-bold uppercase py-3 flex items-center justify-center gap-2 hover:bg-red-600 hover:text-white transition-colors">
                    <ShoppingBag className="w-4 h-4" /> Adicionar ao Ingresso
                  </button>
                </div>
              </div>

              {/* Infos */}
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold font-mono text-zinc-200 group-hover:text-red-500 transition-colors max-w-[70%]">
                  {product.name}
                </h3>
                <span className="text-lg font-bold text-white">
                  {product.price}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}