import Image from "next/image";
import Effects from "./Effects";
import WhatsApp from "./WhatsApp";

const wa = (msg: string) => `https://wa.me/5589981375207?text=${encodeURIComponent(msg)}`;
const INSTAGRAM = "https://www.instagram.com/katiamoura.joias/";

const pecas = [
  { cls: "c1", nome: "Pulseiras", tipo: "Joias", video: "pecas" },
  { cls: "c2", nome: "Brincos", tipo: "Joias", video: "argolas" },
  { cls: "c3", nome: "Relógios", tipo: "Relojoaria", video: "relogios" },
  { cls: "c4", nome: "Vitrine", tipo: "Semijoias", video: "colecao" },
  { cls: "c5", nome: "Colares", tipo: "Joias", img: "colar-vitrine-2" },
];

const servicos = [
  ["01", "Perfuração humanizada", "Atendimento acolhedor, com técnica de pinça e materiais seguros."],
  ["02", "Projeto auricular", "Curadoria de piercings para compor sua orelha com harmonia."],
  ["03", "Lobuloplastia", "Reparo de lóbulo não cirúrgico, com cuidado e segurança."],
  ["04", "Joias em titânio", "Peças hipoalergênicas para cicatrizar bem e brilhar."],
];

function Word({ text }: { text: string }) {
  return (
    <>
      {[...text].map((c, i) => (
        <span className="mask" key={i}>
          <span className="l" aria-hidden="true">{c}</span>
        </span>
      ))}
    </>
  );
}

function Pill({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a className="pill" href={href} target="_blank" rel="noopener noreferrer">
      {children} <i>+</i>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <div className="dk-wrap">
        <nav className="dk" aria-label="Principal">
          <a className="dk-brand" href="#inicio">Kátia Moura</a>
          <a className="dk-tab" href="#joias">Joias</a>
          <a className="dk-tab" href="#perfuracao">Perfuração</a>
          <a className="dk-tab" href="#sobre">Sobre</a>
          <a className="dk-cta" href={wa("Olá! Quero agendar meu atendimento na Kátia Moura Joias.")} target="_blank" rel="noopener noreferrer">
            Agendar
          </a>
        </nav>
      </div>

      <main>
        <section id="inicio" className="hero">
          <div className="hero-media">
            <video src="/media/hero.mp4" poster="/media/hero.jpg" autoPlay muted loop playsInline preload="auto" />
            <div className="hero-wash" />
          </div>
          <h2 className="hero-title">
            <span className="ln"><span>Joias</span></span>
            <span className="ln"><span>e Piercing</span></span>
          </h2>
          <a className="pill hero-pill" href="#sobre">Conhecer <i>+</i></a>
          <span className="bracket hero-scroll">[ Role para explorar ]</span>
          <span className="bracket hero-note">Bom Jesus<br />Piauí</span>
          <h1 className="hero-word" aria-label="Kátia"><Word text="Kátia" /></h1>
        </section>

        <section id="sobre" className="sobre">
          <span className="bracket" data-reveal>[ Sobre ]</span>
          <h2 data-reveal>Joias com alma, cuidado em cada detalhe</h2>
          <p className="sobre-p" data-reveal>
            Joias, semijoias e presentes especiais, com perfuração humanizada e lobuloplastia não cirúrgica,
            em um espaço pensado para você.
          </p>
          <Image className="float f1" src="/img/orelha-1.webp" alt="" width={260} height={460} />
          <Image className="float f2" src="/img/colar-ondas.webp" alt="" width={220} height={390} />
          <Image className="float f3" src="/img/katia-2.webp" alt="" width={200} height={355} />
        </section>

        <section id="joias" className="joalheria">
          <div className="sec-head">
            <span className="bracket" data-reveal>[ Joias ]</span>
            <h2 data-reveal>Joias, relógios e <em>presentes.</em></h2>
          </div>
          <div className="jgrid">
            {pecas.map((p) => (
              <article key={p.nome} className={`peca ${p.cls}`}>
                <div className="peca-media">
                  {p.video ? (
                    <video src={`/media/${p.video}.mp4`} poster={`/media/${p.video}.jpg`} muted loop playsInline preload="none" data-lazy />
                  ) : (
                    <Image src={`/img/${p.img}.webp`} alt={p.nome} fill sizes="50vw" />
                  )}
                </div>
                <div className="peca-meta">
                  <div>
                    <strong>{p.nome}</strong>
                    <small>{p.tipo}</small>
                  </div>
                  <a className="mini" href={wa(`Olá! Quero saber mais sobre ${p.nome.toLowerCase()} da Kátia Moura Joias.`)} target="_blank" rel="noopener noreferrer">
                    Perguntar <i>+</i>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="tradicao" className="tradicao">
          <div className="tr-txt">
            <span className="bracket" data-reveal>[ História ]</span>
            <h2 data-reveal>Tudo começou com uma moto, uma maleta e um sonho</h2>
            <p data-reveal>
              Kátia levava beleza de casa em casa. Hoje, a Kátia Moura Joias tem espaço próprio em Bom Jesus,
              com atendimento feito com fé, cuidado e dedicação.
            </p>
            <Pill href={wa("Olá! Quero conhecer a Kátia Moura Joias.")}>Conhecer a loja</Pill>
          </div>
          <div className="tr-strip">
            <video src="/media/auricular.mp4" poster="/media/auricular.jpg" muted loop playsInline preload="none" data-lazy />
          </div>
          <dl className="tr-nums">
            <div><dt><b style={{ fontWeight: 400 }} data-count="2">2</b> <span>anos</span></dt><dd>de loja física em Bom Jesus</dd></div>
            <div><dt>2 em 1</dt><dd>Joias e body piercing</dd></div>
            <div><dt><b style={{ fontWeight: 400 }} data-count="5">5</b> <span>mil+</span></dt><dd>seguidoras no Instagram</dd></div>
          </dl>
        </section>

        <section id="perfuracao" className="salao">
          <span className="bracket" data-reveal>[ Perfuração ]</span>
          <h2 data-reveal>Segurança e acolhimento,<br /><em>do começo ao fim.</em></h2>
          <div className="servicos">
            {servicos.map(([n, t, d]) => (
              <div className="servico" key={n} data-reveal>
                <span>{n}</span>
                <strong>{t}</strong>
                <p>{d}</p>
              </div>
            ))}
          </div>
          <div className="salao-media">
            <div className="sm">
              <video src="/media/furo2.mp4" poster="/media/furo2.jpg" muted loop playsInline preload="none" data-lazy />
            </div>
            <div className="sm">
              <Image src="/img/orelha-7.webp" alt="Projeto auricular" fill sizes="33vw" />
            </div>
            <div className="assinatura">
              <span className="bracket">[ Projeto auricular ]</span>
              <p>Cada orelha é única e merece um projeto pensado para ela.</p>
              <Pill href={wa("Olá! Quero agendar minha perfuração.")}>Agendar</Pill>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="contato">
        <div className="f-cols">
          <div><h4>Loja</h4><p>Bom Jesus - PI</p></div>
          <div>
            <h4>Atendimento</h4>
            <a href={wa("Olá! Vim pelo site da Kátia Moura Joias.")} target="_blank" rel="noopener noreferrer">WhatsApp</a>
            <p className="dim">Joias e body piercing</p>
          </div>
          <div>
            <h4>Siga</h4>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@katiamoura.joias</a>
          </div>
        </div>
        <div className="f-line"><span>© Kátia Moura Joias e Body Piercing</span><span>Bom Jesus · PI</span></div>
        <div className="f-word" aria-hidden="true"><Word text="Kátia" /></div>
      </footer>

      <WhatsApp />
      <Effects />
    </>
  );
}
