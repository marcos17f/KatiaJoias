import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";

const display = Instrument_Serif({ variable: "--font-display", subsets: ["latin"], weight: "400", style: ["normal", "italic"] });
const body = Inter({ variable: "--font-body", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Kátia Moura Joias | Joias, semijoias e body piercing em Bom Jesus - PI",
  description:
    "Joias, semijoias, relógios e presentes especiais. Perfuração humanizada e lobuloplastia não cirúrgica em Bom Jesus - PI.",
};

export const viewport: Viewport = { viewportFit: "cover", themeColor: "#f2e9d8" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
