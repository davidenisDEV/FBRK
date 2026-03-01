"use client";

import { useState } from "react";
import { Terminal, Unlock, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function SecretArea() {
  const [isOpen, setIsOpen] = useState(false);
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [status, setStatus] = useState<"IDLE" | "ERROR" | "SUCCESS">("IDLE");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Senha hardcoded como pedido
    if (user.toUpperCase() === "FBRK" && pass === "07/12/2026") {
      setStatus("SUCCESS");
    } else {
      setStatus("ERROR");
      setTimeout(() => setStatus("IDLE"), 2000);
    }
  };

  return (
    <>
      {/* Gatilho Escondido (Pode ser um botão no footer ou algo discreto) */}
      <div className="py-12 bg-black flex justify-center">
        <button 
          onClick={() => setIsOpen(true)}
          className="text-zinc-800 hover:text-red-900 font-mono text-xs tracking-[0.5em] transition-colors"
        >
          /// RESTRICTED AREA ACCESS
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <div className="w-full max-w-lg border border-zinc-800 bg-black p-1 relative">
              <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 text-zinc-500 hover:text-white"><X /></button>
              
              {/* Header do Terminal */}
              <div className="bg-zinc-900 p-2 flex items-center gap-2 mb-8">
                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                <span className="ml-4 font-mono text-xs text-zinc-400">root@fabrika-system:~# login</span>
              </div>

              <div className="p-8">
                {status === "SUCCESS" ? (
                  <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center space-y-6">
                    <Unlock className="w-12 h-12 text-green-500 mx-auto" />
                    <h3 className="text-2xl font-mono text-green-500 font-bold uppercase">ACCESS GRANTED</h3>
                    <p className="text-zinc-400 font-mono text-sm">
                      Bem-vindo ao círculo interno. Use o código abaixo para 20% OFF no ingresso VIP.
                    </p>
                    <div className="bg-zinc-900 border border-green-900 p-4 text-2xl font-black text-white tracking-widest select-all">
                      UNDERGROUND_2026
                    </div>
                  </motion.div>
                ) : (
                  <form onSubmit={handleLogin} className="space-y-6">
                    <div className="space-y-2">
                      <label className="block font-mono text-xs text-red-500 uppercase tracking-widest">User ID</label>
                      <input 
                        type="text" 
                        value={user}
                        onChange={e => setUser(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 p-3 text-white font-mono focus:border-red-600 outline-none uppercase"
                        placeholder="_"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="block font-mono text-xs text-red-500 uppercase tracking-widest">Password</label>
                      <input 
                        type="text" 
                        value={pass}
                        onChange={e => setPass(e.target.value)}
                        className="w-full bg-zinc-900 border border-zinc-800 p-3 text-white font-mono focus:border-red-600 outline-none"
                        placeholder="DD/MM/YYYY"
                      />
                    </div>
                    
                    {status === "ERROR" && (
                      <p className="text-red-600 font-mono text-xs animate-pulse">>> ACCESS DENIED. INVALID CREDENTIALS.</p>
                    )}

                    <button className="w-full bg-white text-black font-mono font-bold uppercase py-3 hover:bg-red-600 hover:text-white transition-colors">
                      Authenticate
                    </button>
                  </form>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}