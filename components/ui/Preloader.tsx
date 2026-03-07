"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Preloader() {
  const [isMounted, setIsMounted] = useState(false);
  const [loading, setLoading] = useState(true);
  const [text, setText] = useState("");
  const [isReady, setIsReady] = useState(false);
  const [waitingForWarning, setWaitingForWarning] = useState(true);
  
  const fullText = "SYSTEM_INITIALIZED...";

  useEffect(() => {
    // 1. Marca que o componente foi montado no cliente
    setIsMounted(true);

    // 2. Verifica se o preloader JÁ RODOU nesta sessão
    const preloaderDone = sessionStorage.getItem("fabrika_preloader_done");
    if (preloaderDone) {
      setLoading(false);
      return; // Se já rodou, cancela a execução do resto
    }

    // 3. Se não rodou, verifica se o aviso de segurança já foi aceito
    const hasAccepted = sessionStorage.getItem("fabrika_warning");
    if (hasAccepted) {
      setWaitingForWarning(false);
    }

    // Fica "escutando" caso o usuário clique no botão de aceitar o aviso
    const handleWarningAccepted = () => setWaitingForWarning(false);
    window.addEventListener("warningAccepted", handleWarningAccepted);

    return () => window.removeEventListener("warningAccepted", handleWarningAccepted);
  }, []);

  useEffect(() => {
    // 🛑 Trava a animação se estiver esperando o WarningModal ou se o preloader já tiver rodado
    if (waitingForWarning || !loading) return;

    let currentText = "";
    let currentIndex = 0;

    const typingInterval = setInterval(() => {
      if (currentIndex < fullText.length) {
        currentText += fullText[currentIndex];
        setText(currentText);
        currentIndex++;
      } else {
        clearInterval(typingInterval);
        setIsReady(true); // Libera o botão de entrada
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, [waitingForWarning, loading]);

  // --- NOVA FUNÇÃO DE EXECUÇÃO E MEMÓRIA ---
  const handleExecute = () => {
    // Salva na memória do navegador que o preloader já foi completado
    sessionStorage.setItem("fabrika_preloader_done", "true");
    setLoading(false);
  };

  // Escuta a tecla ENTER
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Enter' && isReady) {
        handleExecute();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isReady]);

  // 🛑 Evita o erro de hidratação do Next.js e impede que o componente pisque na tela antes de sumir
  if (!isMounted) return null;

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ 
            opacity: 0,
            scale: 1.1,
            filter: "brightness(2) contrast(2)",
            transition: { duration: 0.6, ease: "anticipate" } 
          }}
          className="fixed inset-0 z-[9999] bg-black flex items-center justify-center p-6"
        >
          {/* Só renderiza o painel do terminal APÓS aceitar o aviso */}
          {!waitingForWarning && (
            <div className="w-full max-w-2xl border border-zinc-800 bg-zinc-950 p-8 shadow-[0_0_50px_rgba(255,0,0,0.05)]">
              <p className="text-zinc-500 font-mono text-xs mb-4 uppercase tracking-widest">
                FBRK_OS v2.4.0 <br/>
                ESTABLISHING SECURE CONNECTION...
              </p>
              
              <h1 className="text-2xl md:text-4xl font-mono font-bold text-red-600 tracking-tighter mb-8">
                &gt; {text}
                <span className="animate-pulse text-white">_</span>
              </h1>

              {isReady && (
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                  <button 
                    onClick={handleExecute} // Chama a nova função com a memória
                    className="w-full py-4 border-2 border-red-600 text-red-600 font-mono font-black tracking-[0.3em] uppercase hover:bg-red-600 hover:text-black transition-all animate-pulse hover:animate-none"
                  >
                    [ PRESS ENTER OR CLICK TO EXECUTE ]
                  </button>
                </motion.div>
              )}
            </div>
          )}
        </motion.div>
      )}
    </AnimatePresence>
  );
}