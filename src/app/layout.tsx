import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "APImport | Bazar de Productos Importados",
  description: "Descubrí los mejores productos importados directo a tu puerta. Calidad garantizada, precios inigualables.",
  keywords: "bazar, productos importados, importadora, Mendoza, Argentina",
  openGraph: {
    title: "APImport | Bazar de Productos Importados",
    description: "Descubrí los mejores productos importados directo a tu puerta.",
    url: "https://apimport.ar",
    siteName: "APImport",
    locale: "es_AR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.className} bg-primary text-secondary antialiased`}>
        {children}
      </body>
    </html>
  );
}
