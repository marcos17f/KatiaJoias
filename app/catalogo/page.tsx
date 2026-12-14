import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DockNav from "../DockNav";
import Effects from "../Effects";
import WhatsApp from "../WhatsApp";
import { DOCK_TABS, INSTAGRAM, wa } from "../data/catalog";
import CatalogGrid from "./CatalogGrid";

export const metadata: Metadata = {
  title: "Catálogo — Kátia Moura Joias e Body Piercing",
  description:
    "Explore colares, brincos, anéis, pulseiras, relógios e projetos auriculares da Kátia Moura Joias em Bom Jesus - PI.",
};

async function CatalogContent({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  const params = await searchParams;
  return <CatalogGrid initialCategory={params.categoria} />;
}

export default function CatalogoPage({
  searchParams,
}: {
  searchParams: Promise<{ categoria?: string }>;
}) {
  return (
    <>
      <Link className="corner-logo" href="/" aria-label="Kátia Moura Joias, início">
        <Image
          src="/logo-ka-mono.png"
          alt="Kátia Moura Joias e Body Piercing"
          width={300}
          height={192}
          priority
        />
      </Link>

      <DockNav
        tabs={DOCK_TABS}
        cta={{
          label: "Agendar",
          href: wa("Olá! Quero agendar meu atendimento na Kátia Moura Joias."),
          external: true,
        }}
      />

      <main className="cat-page">
        <header className="cat-head">
          <div className="cat-head-top">
            <span className="bracket">[ Catálogo ]</span>
            <Link className="cat-back" href="/">
              ← Voltar ao início
            </Link>
          </div>
          <h1>
            Curadoria de joias <em>e projetos auriculares.</em>
          </h1>
          <p className="cat-lead">
            Escolha sua categoria e fale direto com a loja no WhatsApp para
            consultar disponibilidade, valores e agendar seu atendimento em Bom
            Jesus - PI.
          </p>
        </header>

        <section aria-label="Lista de peças do catálogo">
          <Suspense fallback={<CatalogGrid />}>
            <CatalogContent searchParams={searchParams} />
          </Suspense>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-dots" aria-hidden="true" />
        <div className="footer-panel">
          <div className="footer-grid">
            <div>
              <Image
                className="footer-logo"
                src="/logo-ka.png"
                alt="Kátia Moura Joias e Body Piercing"
                width={500}
                height={357}
              />
              <p className="footer-tag">
                Joias, semijoias e presentes especiais, com perfuração humanizada
                em Bom Jesus - PI.
              </p>
            </div>
            <nav aria-label="Navegação">
              <p>Explorar</p>
              <ul>
                <li><Link href="/">Início</Link></li>
                <li><Link href="/#joias">Vitrine</Link></li>
                <li><Link href="/#perfuracao">Perfuração</Link></li>
                <li><Link href="/#katia">Sobre</Link></li>
              </ul>
            </nav>
            <div>
              <p>Atendimento</p>
              <ul>
                <li>
                  <a
                    href={wa("Olá! Quero saber mais sobre uma peça do catálogo.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Falar no WhatsApp
                  </a>
                </li>
                <li>
                  <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">
                    @katiamoura.joias
                  </a>
                </li>
                <li>Bom Jesus - PI</li>
              </ul>
            </div>
            <div>
              <p>Horário</p>
              <ul>
                <li>Bom Jesus - Piauí</li>
                <li>Atendimento personalizado</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      <WhatsApp />
      <Effects />
    </>
  );
}
