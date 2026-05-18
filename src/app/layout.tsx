import type { Metadata } from "next";
import { Poppins, Inter } from "next/font/google";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "COMPONENTES ONLINE | Soluciones para Laboratorios Universitarios",
  description: "Proveedor especializado de consumibles, componentes y equipos para laboratorios académicos, científicos y tecnológicos en Cartagena, Colombia.",
  keywords: ["laboratorios", "universidades", "consumibles", "electrónica", "componentes", "Cartagena", "Colombia"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="scroll-smooth">
      <body className={`${poppins.variable} ${inter.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
