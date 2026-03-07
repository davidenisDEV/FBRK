import { Preloader } from "@/components/ui/Preloader";
import { WarningModal } from "@/components/ui/WarningModal"; 
import { AudioPlayer } from "@/components/ui/AudioPlayer";   
import { FabrikaFrame } from "@/components/layout/FabrikaFrame";
import { MobileStickyBar } from "@/components/floating/MobileStickyBar"; 

import { Hero } from "@/components/sections/Hero";
import { Lineup } from "@/components/sections/Lineup"; 
import { Location } from "@/components/sections/Location";
import { History } from "@/components/sections/History"; 
import { Tickets } from "@/components/sections/Tickets"; 
import { Merch } from "@/components/sections/Merch";     
import { InstaFeed } from "@/components/sections/InstaFeed"; 
import { Partners } from "@/components/sections/Partners"; 
import { SecretArea } from "@/components/sections/SecretArea";
import { FAQ } from "@/components/sections/FAQ"; 
import { Footer } from "@/components/sections/Footer";
import { WhatsAppBtn } from "@/components/floating/WhatsAppBtn";
import { CursorGlow } from "@/components/floating/CursorGlow"; 

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white font-sans relative selection:bg-red-600 selection:text-white">
      {/* 1. Modais e Loaders Iniciais */}
      
      <WarningModal />
      <Preloader />
      
      
      {/* 2. Elementos Flutuantes de UX */}
      <CursorGlow />
      <WhatsAppBtn />
      <AudioPlayer />
      <MobileStickyBar />
      
      {/* 3. Estrutura do Site */}
      <FabrikaFrame>
        <Hero />
        <Lineup />
        <Location />
        <History />
        <Tickets />
        <Merch />
        <InstaFeed />  
        <Partners />
        <SecretArea /> 
        <FAQ />
        <Footer />
      </FabrikaFrame>
    </main>
  );
}