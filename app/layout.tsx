import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google"; 
import localFont from "next/font/local"; 
import "./globals.css";
import { ThemeProvider } from "./providers";
import { cn } from "@/lib/utils";
import { GrainOverlay } from "@/components/ui/GrainOverlay";

// Importando os componentes globais do sistema
import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppBtn } from "@/components/floating/WhatsAppBtn";
import { MobileStickyBar } from "@/components/floating/MobileStickyBar";

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-mono" });
const a2Gothic = localFont({ src: "../fonts/A2Gothic-Bold.ttf", variable: "--font-heading", display: "swap" });

export const viewport: Viewport = {
  themeColor: "#000000", // Alterado para preto para não estourar vermelho no celular
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export const metadata: Metadata = {
  title: "FABRIKA | Underground Culture",
  description: "Local Secreto. Ingressos Limitados.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className="dark scroll-smooth" suppressHydrationWarning>
      <body 
        className={cn(
          "min-h-screen bg-black font-sans antialiased overflow-x-hidden", 
          inter.variable, 
          a2Gothic.variable,
          jetbrains.variable
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
          <GrainOverlay />
          
          {/* COMPONENTES GLOBAIS (Estes aparecem em TODAS as páginas) */}
          <Navbar />
          
          {/* Conteúdo Dinâmico (As páginas: Hero, Tickets, Location entram aqui) */}
          <main className="relative z-10">
            {children}
          </main>

          <WhatsAppBtn />
          <MobileStickyBar />
          <Footer />

        </ThemeProvider>
      </body>
    </html>
  );
}