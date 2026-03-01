import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono } from "next/font/google"; // <--- Importamos JetBrains
import localFont from "next/font/local"; 
import "./globals.css";
import { ThemeProvider } from "./providers";
import { cn } from "@/lib/utils";
import { GrainOverlay } from "@/components/ui/GrainOverlay";

// Fonte Padrão (Corpo)
const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-sans" 
});

// Fonte Máquina de Escrever (Detalhes Técnicos)
const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono", // <--- Nova variável
});

// Fonte Títulos (Brutalista)
const a2Gothic = localFont({
  src: "../fonts/A2Gothic-Bold.ttf", 
  variable: "--font-heading",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#ff0000",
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
          jetbrains.variable // <--- Injetamos aqui
        )}
      >
        <ThemeProvider attribute="class" defaultTheme="dark" forcedTheme="dark" enableSystem={false}>
          <GrainOverlay />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}