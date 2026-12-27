/**
 * Arquivo centralizado de imagens da Clínica Dra. Luana Passoni.
 *
 * Para substituir qualquer espaço reservado por uma fotografia real,
 * basta adicionar a imagem em `src/assets/images/` (ou URL pública)
 * e preencher o campo `src` no item correspondente abaixo.
 */

export type GalleryCategory =
  | 'Clínica'
  | 'Recepção'
  | 'Salas de atendimento'
  | 'Detalhes do ambiente'
  | 'Dra. Luana'
  | 'Referência estética';

export interface MediaAsset {
  id: string;
  src: string | null;
  alt: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  aspect: 'portrait' | 'landscape' | 'square';
  isEditorialReference?: boolean;
}

export const EDITORIAL_IMAGES = {
  heroStillLife: {
    src: '/src/assets/images/hero_aesthetic_stilllife_1798391151441.jpg',
    alt: 'Composição minimalista com frasco de sérum, orquídea branca e linho rosé em pedra travertino',
    caption: 'Imagem editorial ilustrativa · Espaço reservado para fotografia principal da clínica ou da Dra. Luana',
  },
  facialMood: {
    src: '/src/assets/images/facial_aesthetic_mood_1798391151978.jpg',
    alt: 'Cuidados faciais com frascos de vidro, tigela de cerâmica e quartzo rosa sobre linho claro',
    caption: 'Referência visual de cuidados faciais',
  },
  bodyMood: {
    src: '/src/assets/images/body_wellness_mood_1798391153279.jpg',
    alt: 'Toalhas de algodão enroladas, frascos cerâmicos e sais de cuidado em bandeja de travertino',
    caption: 'Referência visual de bem-estar corporal',
  },
  architectureMood: {
    src: '/src/assets/images/architectural_detail_mood_1798391152780.jpg',
    alt: 'Arco minimalista em tom bege claro com vaso cerâmico e ramo seco sob luz natural',
    caption: 'Referência visual de atmosfera e arquitetura',
  },
} as const;

/**
 * Fotografia principal da seção "Sobre a Dra. Luana".
 * Quando a foto profissional real estiver disponível, preencha `src`.
 */
export const DRA_LUANA_PORTRAIT: MediaAsset = {
  id: 'dra-luana-principal',
  src: '/assets/aistudio/download_8fa589e9.jpg',
  alt: 'Dra. Luana Passoni em frente à logomarca da clínica',
  title: 'Dra. Luana Passoni',
  category: 'Dra. Luana',
  caption: 'Dra. Luana Passoni · Estética Avançada',
  aspect: 'landscape',
};

/**
 * Galeria organizada por categoria para fácil substituição.
 * Slots com `src: null` exibem uma moldura elegante reservada para fotos reais.
 */
export const GALLERY_ITEMS: MediaAsset[] = [
  {
    id: 'foto-sala-01',
    src: '/assets/aistudio/download_d96001f7.jpg',
    alt: 'Sala de atendimento da Clínica Dra. Luana Passoni com maca, parede verde e logomarca',
    title: 'Sala de atendimento',
    category: 'Salas de atendimento',
    caption: 'Sala de atendimento da Clínica Dra. Luana Passoni.',
    aspect: 'landscape',
  },
  {
    id: 'foto-recepcao-01',
    src: null,
    alt: 'Espaço reservado para foto real da recepção da clínica',
    title: 'Recepção',
    category: 'Recepção',
    caption: 'Ambiente de acolhimento e recepção da clínica — espaço reservado para foto real.',
    aspect: 'landscape',
  },
  {
    id: 'ref-arquitetura-01',
    src: EDITORIAL_IMAGES.architectureMood.src,
    alt: EDITORIAL_IMAGES.architectureMood.alt,
    title: 'Atmosfera em tons suaves',
    category: 'Referência estética',
    caption: 'Imagem editorial ilustrativa representando a paleta e a leveza visual da marca (não é foto real da clínica).',
    aspect: 'landscape',
    isEditorialReference: true,
  },
  {
    id: 'foto-clinica-01',
    src: null,
    alt: 'Espaço reservado para foto real da estrutura interna da clínica',
    title: 'Espaço da clínica',
    category: 'Clínica',
    caption: 'Clínica Dra. Luana Passoni em Cafelândia – PR — aguardando foto real.',
    aspect: 'landscape',
  },
  {
    id: 'ref-facial-01',
    src: EDITORIAL_IMAGES.facialMood.src,
    alt: EDITORIAL_IMAGES.facialMood.alt,
    title: 'Cuidado facial e textura',
    category: 'Referência estética',
    caption: 'Imagem editorial ilustrativa de estética facial (não é foto real da clínica).',
    aspect: 'landscape',
    isEditorialReference: true,
  },
  {
    id: 'foto-detalhes-01',
    src: null,
    alt: 'Espaço reservado para foto real de detalhes do ambiente da clínica',
    title: 'Detalhes do ambiente',
    category: 'Detalhes do ambiente',
    caption: 'Espaço reservado para registros reais dos detalhes e cuidados do ambiente.',
    aspect: 'landscape',
  },
  {
    id: 'ref-bemestar-01',
    src: EDITORIAL_IMAGES.bodyMood.src,
    alt: EDITORIAL_IMAGES.bodyMood.alt,
    title: 'Pausa e bem-estar',
    category: 'Referência estética',
    caption: 'Imagem editorial ilustrativa de bem-estar corporal (não é foto real da clínica).',
    aspect: 'landscape',
    isEditorialReference: true,
  },
];
