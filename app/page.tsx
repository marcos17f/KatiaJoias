import Image from "next/image";

const WHATSAPP = "https://wa.me/5589981375207";
const INSTAGRAM = "https://www.instagram.com/katiamoura.joias/";

const colecao = [
  "colar-vitrine-2", "pulseiras", "aneis", "colar-ondas",
  "colar-elos", "pingente", "brinco-dourado", "joias-vermelho",
];
const orelhas = [
  "orelha-1", "orelha-3", "orelha-7", "orelha-5", "orelha-8", "orelha-10",
];
const servicos = [
  ["Perfuração humanizada", "Atendimento acolhedor, técnica com pinça e materiais seguros."],
  ["Projeto auricular", "Curadoria de piercings para compor sua orelha com harmonia."],
  ["Lobuloplastia não cirúrgica", "Reparo de lóbulo com cuidado, segurança e sem cirurgia."],
  ["Joias e semijoias", "Peças, relógios e presentes especiais para cada momento."],
];

function Photo({ name, alt, className = "" }: { name: string; alt: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden bg-cream ${className}`}>
      <Image
        src={`/img/${name}.webp`}
        alt={alt}
        fill
        sizes="(min-width: 1024px) 25vw, 50vw"
        className="object-cover transition-transform duration-700 hover:scale-105"
      />
    </div>
  );
}

function Cta({ children, light = false }: { children: React.ReactNode; light?: boolean }) {
  return (
    <a
      href={WHATSAPP}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-block px-8 py-3 text-sm uppercase tracking-[0.2em] transition-colors ${
        light ? "bg-cream text-wine hover:bg-white" : "bg-wine text-cream hover:bg-ink"
      }`}
    >
      {children}
    </a>
  );
}

export default function Home() {
  return (
    <>
      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-6 py-5 text-cream md:px-12">
        <span className="font-serif text-2xl tracking-wide">Kátia Moura</span>
        <nav className="hidden gap-8 text-sm uppercase tracking-[0.2em] md:flex">
          <a href="#colecao">Coleção</a>
          <a href="#perfuracao">Perfuração</a>
          <a href="#sobre">A loja</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <section className="relative flex min-h-[92vh] items-end">
        <Image src="/img/colar-vitrine.webp" alt="Colares dourados na vitrine" fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-ink/40" />
        <div className="relative max-w-2xl px-6 pb-16 text-cream md:px-12 md:pb-24">
          <p className="mb-4 text-sm uppercase tracking-[0.3em]">Joias · Semijoias · Body Piercing</p>
          <h1 className="font-serif text-5xl leading-tight md:text-7xl">
            Joias que contam a sua <em>história</em>
          </h1>
          <div className="mt-8">
            <Cta light>Peça pelo WhatsApp</Cta>
          </div>
        </div>
      </section>

      <section id="colecao" className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="text-center font-serif text-4xl md:text-5xl">Nossa coleção</h2>
        <p className="mx-auto mt-4 max-w-xl text-center text-ink/70">
          Colares, pulseiras, anéis e brincos escolhidos com carinho para presentear ou se presentear.
        </p>
        <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {colecao.map((n) => (
            <Photo key={n} name={n} alt="Joia da coleção Kátia Moura" className="aspect-[4/5]" />
          ))}
        </div>
      </section>

      <section id="perfuracao" className="bg-wine py-20 text-cream md:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center font-serif text-4xl md:text-5xl">Perfuração humanizada</h2>
          <p className="mx-auto mt-4 max-w-xl text-center text-cream/80">
            Segurança, técnica e acolhimento em cada atendimento. Monte o seu projeto auricular.
          </p>
          <div className="mt-12 grid grid-cols-2 gap-3 md:grid-cols-6 md:gap-4">
            {orelhas.map((n) => (
              <Photo key={n} name={n} alt="Projeto auricular com piercings" className="aspect-[3/4]" />
            ))}
          </div>
          <div className="mt-16 grid gap-10 md:grid-cols-4">
            {servicos.map(([titulo, texto]) => (
              <div key={titulo} className="border-t border-gold pt-5">
                <h3 className="font-serif text-2xl">{titulo}</h3>
                <p className="mt-2 text-sm text-cream/80">{texto}</p>
              </div>
            ))}
          </div>
          <div className="mt-14 text-center">
            <Cta light>Agendar meu atendimento</Cta>
          </div>
        </div>
      </section>

      <section id="sobre" className="mx-auto grid max-w-6xl items-center gap-10 px-6 py-20 md:grid-cols-2 md:py-28">
        <Photo name="katia-1" alt="Kátia Moura na loja" className="aspect-[4/5]" />
        <div>
          <h2 className="font-serif text-4xl md:text-5xl">Tudo começou com um sonho</h2>
          <p className="mt-6 leading-relaxed text-ink/80">
            Kátia começou levando beleza de casa em casa, com uma moto e uma maleta. Hoje, a Kátia Moura Joias
            tem espaço próprio em Bom Jesus - PI, onde você encontra joias, semijoias, relógios, presentes
            especiais e o serviço de body piercing com cuidado e segurança.
          </p>
          <div className="mt-8 grid grid-cols-2 gap-3">
            <Photo name="loja-2" alt="Interior da loja" className="aspect-square" />
            <Photo name="loja-1" alt="Espaço de atendimento" className="aspect-square" />
          </div>
        </div>
      </section>

      <section id="contato" className="bg-ink py-20 text-center text-cream md:py-28">
        <h2 className="font-serif text-4xl md:text-5xl">Venha nos visitar</h2>
        <p className="mt-4 text-cream/80">📍 Bom Jesus - PI</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Cta light>Chamar no WhatsApp</Cta>
          <a
            href={INSTAGRAM}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block border border-cream px-8 py-3 text-sm uppercase tracking-[0.2em] hover:bg-cream hover:text-ink"
          >
            @katiamoura.joias
          </a>
        </div>
      </section>

      <footer className="bg-ink py-6 text-center text-xs text-cream/50">
        © Kátia Moura Joias e Body Piercing
      </footer>
    </>
  );
}
