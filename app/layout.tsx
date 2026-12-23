import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Onest } from "next/font/google";
import "./globals.css";

const grotesk = Space_Grotesk({ variable: "--font-grotesk", subsets: ["latin"] });
const jetbrains = JetBrains_Mono({ variable: "--font-jetbrains", subsets: ["latin"] });
// Solo para el nombre grande del inicio.
const onest = Onest({ variable: "--font-onest", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Miguel Vélez · Desarrollador Backend y Datos",
  description:
    "Portafolio de Miguel Ángel Vélez Martínez, Ingeniero en Informática enfocado en desarrollo backend, bases de datos y lógica de negocio.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${grotesk.variable} ${jetbrains.variable} ${onest.variable} antialiased`}>
      <body className="min-h-screen">{children}</body>
    </html>
  );
}
