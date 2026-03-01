"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const fullText = "FABRIKA IS OPENNING...";

  useEffect(() => {
    // Efeito de digitação
    let currentText = "";
    let currentIndex = 0;

    const typingInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        currentText += fullText[currentIndex];
        setText(currentText);
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        // Espera um pouco e fecha o loader
        setTimeout(() => setLoading(false), 800);
      }
    }, 100); // Velocidade da digitação

    return () => clearInterval(typingInterval);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: "-100%", transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center cursor-none"
        >
          <div className="text-center">
            {/* Texto Glitch no Loader */}
            <h1 className="text-4xl md:text-6xl font-mono font-bold text-red-600 tracking-tighter">
              {text}
              <span className="animate-pulse text-white">_</span>
            </h1>
            
            <div className="mt-8 flex justify-center gap-2">
              <div className="w-2 h-2 bg-zinc-800 animate-bounce delay-75"></div>
              <div className="w-2 h-2 bg-zinc-800 animate-bounce delay-150"></div>
              <div className="w-2 h-2 bg-zinc-800 animate-bounce delay-300"></div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}