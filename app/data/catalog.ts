import type { DockTab } from "../DockNav";

export const INSTAGRAM = "https://www.instagram.com/katiamoura.joias/";

export const wa = (msg: string) =>
  `https://wa.me/5589981375207?text=${encodeURIComponent(msg)}`;

export type CatalogCategory =
  | "todos"
  | "colares"
  | "brincos-aneis"
  | "pulseiras-relogios"
  | "piercings";

export interface CatalogItem {
  id: string;
  nome: string;
  categoria: Exclude<CatalogCategory, "todos">;
  categoriaLabel: string;
  descricao: string;
  img: string;
}

export const CATALOG_CATEGORIES: { id: CatalogCategory; label: string }[] = [
  { id: "todos", label: "Todos" },
  { id: "colares", label: "Colares" },
  { id: "brincos-aneis", label: "Brincos e Anéis" },
  { id: "pulseiras-relogios", label: "Pulseiras e Relógios" },
  { id: "piercings", label: "Piercings" },
];

export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "colar-vitrine-2",
    nome: "Conjunto Dourado Vitrine",
    categoria: "colares",
    categoriaLabel: "Colares",
    descricao: "Colar três voltas orgânicas com pulseira, anel e brincos cravejados.",
    img: "/img/colar-vitrine-2.webp",
  },
  {
    id: "colar-vitrine",
    nome: "Conjunto Escultural Prata",
    categoria: "colares",
    categoriaLabel: "Colares",
    descricao: "Gargantilha torcida escultural, brincos e bracelete em acabamento espelhado.",
    img: "/img/colar-vitrine.webp",
  },
  {
    id: "colar-dourado",
    nome: "Choker Malha Dourada",
    categoria: "colares",
    categoriaLabel: "Colares",
    descricao: "Design estruturado em elos entrelaçados para destacar o colo.",
    img: "/img/colar-dourado.webp",
  },
  {
    id: "colar-elos",
    nome: "Colar Elos Cartier",
    categoria: "colares",
    categoriaLabel: "Colares",
    descricao: "Elos alongados com detalhes texturizados e fecho seguro.",
    img: "/img/colar-elos.webp",
  },
  {
    id: "colar-ondas",
    nome: "Colar Ondas",
    categoria: "colares",
    categoriaLabel: "Colares",
    descricao: "Peça leve e fluida para usar sozinha ou em mix de colares.",
    img: "/img/colar-ondas.webp",
  },
  {
    id: "pingente-gota",
    nome: "Colar Gravata Gota",
    categoria: "colares",
    categoriaLabel: "Colares",
    descricao: "Corrente delicada com gota cravejada em zircônias e pingente texturizado.",
    img: "/img/pingente.webp",
  },
  {
    id: "brinco-dourado",
    nome: "Conjunto Texturizado",
    categoria: "brincos-aneis",
    categoriaLabel: "Brincos e Anéis",
    descricao: "Brinco botão e anel statement em acabamento pontilhado dourado.",
    img: "/img/brinco-dourado.webp",
  },
  {
    id: "mix-aneis",
    nome: "Mix de Anéis Cravejados",
    categoria: "brincos-aneis",
    categoriaLabel: "Brincos e Anéis",
    descricao: "Solitários e aparadores com cravação em zircônias lapidadas.",
    img: "/img/aneis.webp",
  },
  {
    id: "ponto-de-luz",
    nome: "Conjunto Ponto de Luz",
    categoria: "brincos-aneis",
    categoriaLabel: "Brincos e Anéis",
    descricao: "Colar, par de brincos e anel solitário clássico para presentear.",
    img: "/img/joias-vermelho.webp",
  },
  {
    id: "pulseiras-trevo",
    nome: "Mix Pulseiras Trevo",
    categoria: "pulseiras-relogios",
    categoriaLabel: "Pulseiras e Relógios",
    descricao: "Braceletes torcidos e corrente delicada com trevos em madrepérola.",
    img: "/img/pulseiras.webp",
  },
  {
    id: "relogio-classico",
    nome: "Relógio Clássico Redondo",
    categoria: "pulseiras-relogios",
    categoriaLabel: "Pulseiras e Relógios",
    descricao: "Mostrador minimalista com pulseira metálica e bracelete fino.",
    img: "/img/pulseira-homem.webp",
  },
  {
    id: "relogio-bicolor",
    nome: "Relógio Quadrado Bicolor",
    categoria: "pulseiras-relogios",
    categoriaLabel: "Pulseiras e Relógios",
    descricao: "Caixa retangular dourada e prata com pulseira articulada.",
    img: "/img/relogio-1.webp",
  },
  {
    id: "orelha-1",
    nome: "Projeto Auricular 01",
    categoria: "piercings",
    categoriaLabel: "Piercings",
    descricao: "Composição em titânio hipoalergênico com perfuração humanizada.",
    img: "/img/orelha-1.webp",
  },
  {
    id: "orelha-2",
    nome: "Projeto Auricular 02",
    categoria: "piercings",
    categoriaLabel: "Piercings",
    descricao: "Curadoria de argolas e pontos de luz em harmonia anatômica.",
    img: "/img/orelha-2.webp",
  },
  {
    id: "orelha-3",
    nome: "Projeto Auricular 03",
    categoria: "piercings",
    categoriaLabel: "Piercings",
    descricao: "Joias em titânio para cicatrização segura e brilho duradouro.",
    img: "/img/orelha-3.webp",
  },
  {
    id: "orelha-4",
    nome: "Projeto Auricular 04",
    categoria: "piercings",
    categoriaLabel: "Piercings",
    descricao: "Composição delicada com aplicação por pinça e material estéril.",
    img: "/img/orelha-4.webp",
  },
  {
    id: "orelha-5",
    nome: "Projeto Auricular 05",
    categoria: "piercings",
    categoriaLabel: "Piercings",
    descricao: "Mix auricular pensado para o formato e estilo de cada cliente.",
    img: "/img/orelha-5.webp",
  },
  {
    id: "orelha-6",
    nome: "Projeto Auricular 06",
    categoria: "piercings",
    categoriaLabel: "Piercings",
    descricao: "Detalhes sutis em dourado com conforto desde o primeiro dia.",
    img: "/img/orelha-6.webp",
  },
  {
    id: "orelha-7",
    nome: "Projeto Auricular 07",
    categoria: "piercings",
    categoriaLabel: "Piercings",
    descricao: "Composição completa com equilíbrio entre lóbulo, hélix e conch.",
    img: "/img/orelha-7.webp",
  },
  {
    id: "orelha-8",
    nome: "Projeto Auricular 08",
    categoria: "piercings",
    categoriaLabel: "Piercings",
    descricao: "Curadoria personalizada com peças hipoalergênicas.",
    img: "/img/orelha-8.webp",
  },
  {
    id: "orelha-9",
    nome: "Projeto Auricular 09",
    categoria: "piercings",
    categoriaLabel: "Piercings",
    descricao: "Alinhamento preciso e atendimento acolhedor.",
    img: "/img/orelha-9.webp",
  },
  {
    id: "orelha-10",
    nome: "Projeto Auricular 10",
    categoria: "piercings",
    categoriaLabel: "Piercings",
    descricao: "Pontos de brilho estratégicos para valorizar toda a orelha.",
    img: "/img/orelha-10.webp",
  },
  {
    id: "orelha-11",
    nome: "Projeto Auricular 11",
    categoria: "piercings",
    categoriaLabel: "Piercings",
    descricao: "Composição autoral em titânio com acabamento fino.",
    img: "/img/orelha-11.webp",
  },
];

export const DOCK_TABS: DockTab[] = [
  {
    label: "Joias",
    panel: {
      type: "split",
      items: [
        { title: "Colares", desc: "Elos, pingentes e correntes", href: "/catalogo?categoria=colares", img: "/img/colar-vitrine-2.webp" },
        { title: "Brincos e Anéis", desc: "Argolas, solitários e conjuntos", href: "/catalogo?categoria=brincos-aneis", img: "/img/brinco-dourado.webp" },
        { title: "Pulseiras e Relógios", desc: "Para o dia a dia e presentes", href: "/catalogo?categoria=pulseiras-relogios", img: "/img/pulseiras.webp" },
        { title: "Ver catálogo", desc: "Todas as peças da loja", href: "/catalogo", img: "/img/relogio-1.webp" },
      ],
    },
  },
  {
    label: "Perfuração",
    panel: {
      type: "cards",
      items: [
        { title: "Humanizada", desc: "Pinça e materiais estéreis", href: "/#perfuracao", img: "/img/katia-piercer.webp" },
        { title: "Projeto auricular", desc: "Orelha pensada para você", href: "/catalogo?categoria=piercings", img: "/img/orelha-7.webp" },
        { title: "Titânio", desc: "Joias hipoalergênicas", href: "/#perfuracao", img: "/img/orelha-3.webp" },
      ],
    },
  },
  { label: "Catálogo", href: "/catalogo" },
  { label: "Sobre", href: "/#katia" },
];
