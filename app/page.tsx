import Image from "next/image";
import DockNav from "./DockNav";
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

const linha = [
  ["2024", "A loja ganha endereço próprio em Bom Jesus - PI."],
  ["2025", "Body piercer especializada: perfuração humanizada, com pinça e materiais estéreis."],
  ["2025", "Conclui o curso de lobuloplastia não cirúrgica."],
  ["2026", "Renova a loja para receber você com ainda mais carinho."],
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
      {children}<i aria-hidden="true">↗</i>
    </a>
  );
}

export default function Home() {
  return (
    <>
      <a className="corner-logo" href="#inicio" aria-label="Kátia Moura Joias, início">
        <Image src="/logo-ka-mono.png" alt="Kátia Moura Joias e Body Piercing" width={300} height={192} priority />
      </a>
      <DockNav
        tabs={[
          {
            label: "Joias",
            panel: {
              type: "split",
              items: [
                { title: "Colares", desc: "Elos, pingentes e correntes", href: "#joias", img: "/img/colar-vitrine-2.webp" },
                { title: "Brincos", desc: "Argolas e peças delicadas", href: "#joias", img: "/img/brinco-dourado.webp" },
                { title: "Pulseiras", desc: "Para o dia a dia e presentes", href: "#joias", img: "/img/pulseiras.webp" },
                { title: "Relógios", desc: "Relojoaria e semijoias", href: "#joias", img: "/img/relogio-1.webp" },
              ],
            },
          },
          {
            label: "Perfuração",
            panel: {
              type: "cards",
              items: [
                { title: "Humanizada", desc: "Pinça e materiais estéreis", href: "#perfuracao", img: "/img/katia-piercer.webp" },
                { title: "Projeto auricular", desc: "Orelha pensada para você", href: "#perfuracao", img: "/img/orelha-7.webp" },
                { title: "Titânio", desc: "Joias hipoalergênicas", href: "#perfuracao", img: "/img/orelha-3.webp" },
              ],
            },
          },
          { label: "Sobre", href: "#katia" },
        ]}
        cta={{ label: "Agendar", href: wa("Olá! Quero agendar meu atendimento na Kátia Moura Joias."), external: true }}
      />

      <main>
        <section id="inicio" className="hero">
          <div className="hero-media">
            <video className="hs hs-l" src="/media/furo2.mp4" poster="/media/furo2.jpg" autoPlay muted loop playsInline preload="metadata" />
            <video className="hs hs-c" src="/media/hero.mp4" poster="/media/hero.jpg" autoPlay muted loop playsInline preload="auto" />
            <video className="hs hs-r" src="/media/colecao.mp4" poster="/media/colecao.jpg" autoPlay muted loop playsInline preload="metadata" />
            <div className="hero-wash" />
          </div>
          <h2 className="hero-title">
            <span className="ln"><span>Joias</span></span>
            <span className="ln"><span>e Piercing</span></span>
          </h2>
          <a className="pill hero-pill" href="#sobre">Conhecer<i aria-hidden="true">↗</i></a>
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
          <Image className="float f3" src="/img/katia-azul.webp" alt="" width={200} height={355} />
        </section>

        <section id="katia" className="katia">
          <div className="katia-photos">
            <div className="katia-main"><Image src="/img/katia-piercer.webp" alt="Kátia Moura, body piercer" fill sizes="(min-width: 900px) 40vw, 90vw" /></div>
            <div className="katia-sec"><Image src="/img/katia-azul.webp" alt="Kátia Moura na loja" fill sizes="(min-width: 900px) 20vw, 40vw" /></div>
          </div>
          <div className="katia-txt">
            <span className="bracket" data-reveal>[ Kátia Moura ]</span>
            <h2 data-reveal>Uma mulher de fé, com um sonho que virou loja</h2>
            <p data-reveal>
              Tudo começou com uma moto, uma maleta e um grande sonho. Kátia ia de casa em casa levando beleza e
              autoestima para as mulheres. Do porta-malas da moto para a própria joalheria, a jornada continua.
            </p>
            <blockquote data-reveal>
              “Cada joia que escolho para minha loja carrega essa energia: o poder de elevar sua autoestima, de
              lembrar quem você é e de fazer você brilhar ainda mais.”
            </blockquote>
            <ul className="timeline">
              {linha.map(([ano, texto]) => (
                <li key={texto} data-reveal><b>{ano}</b><span>{texto}</span></li>
              ))}
            </ul>
          </div>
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
                    Perguntar<i aria-hidden="true">↗</i>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="tradicao" className="tradicao">
          <div className="tr-txt">
            <span className="bracket" data-reveal>[ Hoje ]</span>
            <h2 data-reveal>Há dois anos fazendo parte da história de muitas mulheres</h2>
            <p data-reveal>
              Elevando a autoestima e tornando momentos ainda mais especiais, com joias escolhidas uma a uma e o mesmo propósito de sempre: fazer você se sentir única.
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
        <div className="footer-dots" aria-hidden="true" />
        <div className="footer-panel" data-reveal>
          <div className="footer-grid">
            <div>
              <Image className="footer-logo" src="/logo-ka.png" alt="Kátia Moura Joias e Body Piercing" width={500} height={357} />
              <p className="footer-tag">Joias, semijoias e presentes especiais, com perfuração humanizada em Bom Jesus - PI.</p>
              <div className="footer-social">
                <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5" /><circle cx="12" cy="12" r="4" /><path d="M17.5 6.5h.01" /></svg>
                </a>
                <a href={wa("Olá! Vim pelo site da Kátia Moura Joias.")} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 21l1.65-4.9A9 9 0 1 1 8 19.4zM9 10c0 3 2 5 5 5l1.5-1.5-2-1-1 .8c-.8-.4-1.4-1-1.8-1.8l.8-1-1-2z" /></svg>
                </a>
              </div>
              <p className="footer-copy">© Kátia Moura Joias e Body Piercing. Todos os direitos reservados.</p>
              <p className="footer-credit">Desenvolvido por <b>MarcosLab</b></p>
            </div>
            <nav aria-label="Joias">
              <p>Joias</p>
              <ul>
                <li><a href="#joias">Pulseiras</a></li>
                <li><a href="#joias">Brincos</a></li>
                <li><a href="#joias">Relógios</a></li>
                <li><a href="#joias">Colares</a></li>
              </ul>
            </nav>
            <nav aria-label="Perfuração">
              <p>Perfuração</p>
              <ul>
                <li><a href="#perfuracao">Perfuração humanizada</a></li>
                <li><a href="#perfuracao">Projeto auricular</a></li>
                <li><a href="#perfuracao">Lobuloplastia</a></li>
              </ul>
            </nav>
            <div>
              <p>Contato</p>
              <ul>
                <li><a href={wa("Olá! Quero agendar meu atendimento.")} target="_blank" rel="noopener noreferrer">Agendar pelo WhatsApp</a></li>
                <li><a href={INSTAGRAM} target="_blank" rel="noopener noreferrer">@katiamoura.joias</a></li>
                <li>Bom Jesus - PI</li>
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
