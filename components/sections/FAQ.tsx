"use client";

import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    question: "Qual a classificação etária do evento?",
    answer: "Evento estritamente para maiores de 18 anos. Obrigatória apresentação de documento original com foto na entrada (RG, CNH ou Passaporte)."
  },
  {
    question: "O local possui estacionamento?",
    answer: "Sim, haverá estacionamento terceirizado no local com segurança, sujeito à lotação. Recomendamos o uso de aplicativos de transporte para maior conforto e segurança (se beber, não dirija)."
  },
  {
    question: "Posso transferir meu ingresso?",
    answer: "Sim. A troca de titularidade pode ser feita uma única vez até 48h antes do evento através da plataforma de vendas oficial."
  },
  {
    question: "É permitido levar câmeras profissionais?",
    answer: "Não. Para manter a privacidade e a imersão da pista, câmeras profissionais não são permitidas. A FABRIKA possui uma política de 'Low Photo' na pista de dança."
  },
  {
    question: "Haverá guarda-volumes?",
    answer: "Sim, teremos guarda-volumes pago para mochilas e itens pessoais. A organização não se responsabiliza por itens deixados fora do guarda-volumes."
  }
];

export function FAQ() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 bg-black border-t border-zinc-900">
      <div className="container mx-auto px-6 max-w-3xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black mb-4 text-white uppercase tracking-tighter">
            Infos <span className="text-red-600">Úteis</span>
          </h2>
          <p className="text-zinc-500 font-mono text-sm tracking-widest uppercase">
            Guia de sobrevivência para a noite.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index} 
              className="bg-zinc-900/50 border border-zinc-800 transition-all hover:border-red-600/50 cursor-pointer group"
              onClick={() => setActiveIndex(activeIndex === index ? null : index)}
            >
              <div className="w-full flex items-center justify-between p-6 text-left">
                <span className={`font-bold text-lg pr-8 uppercase tracking-wide transition-colors ${activeIndex === index ? "text-red-500" : "text-white"}`}>
                  {faq.question}
                </span>
                {activeIndex === index ? (
                  <Minus className="text-red-500 shrink-0 w-5 h-5" />
                ) : (
                  <Plus className="text-zinc-500 shrink-0 w-5 h-5 group-hover:text-white" />
                )}
              </div>

              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-zinc-400 leading-relaxed border-t border-zinc-800 pt-4 text-sm md:text-base">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}