import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Clínica Dental Montevideo | Sonrisas que Transforman",
  description: "Especialistas en estética dental, implantes y ortodoncia moderna en Montevideo. Agendá tu valoración por WhatsApp y obtené la sonrisa que merecés.",
  keywords: ["clínica dental Montevideo", "odontólogos Montevideo", "implantes dentales Montevideo", "estética dental Montevideo", "ortodoncia Montevideo"],
  openGraph: {
    title: "Clínica Dental Montevideo | Sonrisas que Transforman",
    description: "La mejor tecnología dental en el corazón de Montevideo.",
    type: "website",
    locale: "es_UY",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <body className={`${inter.variable}`}>
        {children}
      </body>
    </html>
  );
}
