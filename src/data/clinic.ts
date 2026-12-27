export const CLINIC_INFO = {
  brandShort: 'Dra. Luana Passoni',
  brandFull: 'Clínica Dra. Luana Passoni',
  brandSubtitle: 'Estética Avançada',
  locationShort: 'Cafelândia – PR',
  locationCityState: 'Cafelândia – PR',
  whatsappDisplay: '(45) 99830-9936',
  whatsappNumber: '5545998309936',
  defaultWhatsappMessage:
    'Olá! Acessei o site da Clínica Dra. Luana Passoni e gostaria de saber mais sobre os procedimentos e agendamentos.',
  instagramHandle: '@dra.luanapassoni',
  instagramUrl: 'https://www.instagram.com/dra.luanapassoni/',
  // Preencha quando o endereço independente e o link do mapa forem confirmados.
  googleMapsEmbedUrl: '',
  googleMapsDirectUrl: '',
} as const;

export function buildWhatsappUrl(customMessage?: string): string {
  const message = customMessage ?? CLINIC_INFO.defaultWhatsappMessage;
  return `https://wa.me/${CLINIC_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildProcedureWhatsappUrl(procedureName: string): string {
  const message = `Olá! Acessei o site da Clínica Dra. Luana Passoni e gostaria de saber mais sobre o procedimento: ${procedureName}.`;
  return buildWhatsappUrl(message);
}

export interface NavItem {
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Início', href: '#inicio' },
  { label: 'Sobre', href: '#sobre' },
  { label: 'Procedimentos', href: '#procedimentos' },
  { label: 'Galeria', href: '#galeria' },
  { label: 'Contato', href: '#contato' },
];

/**
 * Espaço estruturado para adicionar formação, registro profissional
 * e especializações reais da Dra. Luana Passoni posteriormente.
 * Mantenha vazio até que os dados oficiais sejam confirmados.
 */
export interface ProfessionalCredentialSlot {
  label: string;
  value: string;
}

export const PROFESSIONAL_INFO_SLOTS: ProfessionalCredentialSlot[] = [
  {
    label: 'Formação acadêmica',
    value: 'Espaço reservado para inserção da graduação oficial.',
  },
  {
    label: 'Especializações e aperfeiçoamentos',
    value: 'Espaço reservado para cursos, pós-graduações e áreas de atuação.',
  },
  {
    label: 'Registro profissional',
    value: 'Espaço reservado para inclusão do conselho e número de registro.',
  },
];

export type FacialCategory = 'Todos' | 'Harmonização e Injetáveis' | 'Pele e Regeneração' | 'Manchas e Acne';

export interface ProcedureItem {
  id: string;
  name: string;
  description: string;
  iconKey:
    | 'sparkles'
    | 'heart'
    | 'compass'
    | 'droplets'
    | 'layers'
    | 'feather'
    | 'zap'
    | 'sun'
    | 'shield'
    | 'leaf'
    | 'wind'
    | 'snowflake'
    | 'activity'
    | 'flower'
    | 'hand'
    | 'waves';
  facialCategory?: Exclude<FacialCategory, 'Todos'>;
}

export const FACIAL_CATEGORIES: FacialCategory[] = [
  'Todos',
  'Harmonização e Injetáveis',
  'Pele e Regeneração',
  'Manchas e Acne',
];

export const FACIAL_PROCEDURES: ProcedureItem[] = [
  {
    id: 'botox',
    name: 'Botox',
    description:
      'Aplicação de toxina botulínica planejada para suavizar linhas de expressão, preservando a naturalidade dos movimentos faciais.',
    iconKey: 'sparkles',
    facialCategory: 'Harmonização e Injetáveis',
  },
  {
    id: 'preenchimento-labial',
    name: 'Preenchimento labial',
    description:
      'Realce sutil de contorno, hidratação e volume labial, respeitando as proporções individuais de cada rosto.',
    iconKey: 'heart',
    facialCategory: 'Harmonização e Injetáveis',
  },
  {
    id: 'harmonizacao-facial',
    name: 'Harmonização facial',
    description:
      'Avaliação global e plano individualizado para equilibrar traços faciais com delicadeza e atenção anatômica.',
    iconKey: 'compass',
    facialCategory: 'Harmonização e Injetáveis',
  },
  {
    id: 'skinbooster',
    name: 'Skinbooster',
    description:
      'Hidratação profunda com ácido hialurônico voltada à melhora do viço, da maciez e da luminosidade da pele.',
    iconKey: 'droplets',
    facialCategory: 'Pele e Regeneração',
  },
  {
    id: 'bioestimuladores',
    name: 'Bioestimuladores de colágeno',
    description:
      'Protocolo que estimula a produção natural de colágeno, oferecendo suporte progressivo à firmeza e à qualidade cutânea.',
    iconKey: 'layers',
    facialCategory: 'Harmonização e Injetáveis',
  },
  {
    id: 'otomodelacao',
    name: 'Otomodelação',
    description:
      'Procedimento não cirúrgico focado em auxiliar no posicionamento harmônico das orelhas, conforme avaliação clínica.',
    iconKey: 'feather',
    facialCategory: 'Harmonização e Injetáveis',
  },
  {
    id: 'jato-de-plasma',
    name: 'Jato de plasma',
    description:
      'Tecnologia estática direcionada ao cuidado localizado de áreas específicas da pele, mediante avaliação prévia.',
    iconKey: 'zap',
    facialCategory: 'Pele e Regeneração',
  },
  {
    id: 'limpeza-de-pele',
    name: 'Limpeza de pele',
    description:
      'Higienização facial cuidadosa para remoção de impurezas e renovação superficial, preparando a pele para receber ativos.',
    iconKey: 'waves',
    facialCategory: 'Pele e Regeneração',
  },
  {
    id: 'peelings',
    name: 'Peelings',
    description:
      'Renovação celular controlada com ativos selecionados conforme o tipo de pele, auxiliando na uniformidade da textura.',
    iconKey: 'leaf',
    facialCategory: 'Pele e Regeneração',
  },
  {
    id: 'manchas',
    name: 'Tratamentos para manchas',
    description:
      'Protocolos personalizados de clareamento e cuidado contínuo voltados ao tom mais uniforme e à proteção cutânea.',
    iconKey: 'sun',
    facialCategory: 'Manchas e Acne',
  },
  {
    id: 'acne',
    name: 'Tratamentos para acne',
    description:
      'Acompanhamento individualizado com foco no equilíbrio da oleosidade, no cuidado inflamatório e na integridade da pele.',
    iconKey: 'shield',
    facialCategory: 'Manchas e Acne',
  },
  {
    id: 'melasma',
    name: 'Tratamentos para melasma',
    description:
      'Abordagem delicada e gradual para gerenciamento do melasma, combinando cuidado em consultório e orientação domiciliar.',
    iconKey: 'flower',
    facialCategory: 'Manchas e Acne',
  },
];

export const BODY_PROCEDURES: ProcedureItem[] = [
  {
    id: 'lipo-enzimatica',
    name: 'Lipo enzimática',
    description:
      'Aplicação localizada de ativos específicos voltada ao contorno corporal, definida após avaliação individual.',
    iconKey: 'droplets',
  },
  {
    id: 'criolipolise',
    name: 'Criolipólise',
    description:
      'Tecnologia de resfriamento controlado indicada para regiões corporais selecionadas durante a consulta.',
    iconKey: 'snowflake',
  },
  {
    id: 'peim',
    name: 'PEIM – Secagem de vasinhos',
    description:
      'Procedimento estético injetável voltado a microvasos aparentes, realizado com avaliação cuidadosa da região.',
    iconKey: 'activity',
  },
  {
    id: 'depilacao-a-laser',
    name: 'Depilação a laser',
    description:
      'Redução progressiva dos pelos com conforto e atenção ao fototipo de cada pele ao longo das sessões.',
    iconKey: 'zap',
  },
  {
    id: 'drenagem-linfatica',
    name: 'Drenagem linfática',
    description:
      'Manobras suaves e rítmicas que favorecem o alívio de inchaço e proporcionam sensação de leveza e relaxamento.',
    iconKey: 'wind',
  },
  {
    id: 'massagens-corporais',
    name: 'Massagens corporais',
    description:
      'Momento de pausa e cuidado físico com técnicas voltadas ao relaxamento muscular e ao bem-estar geral.',
    iconKey: 'hand',
  },
  {
    id: 'massagens-faciais',
    name: 'Massagens faciais',
    description:
      'Toque terapêutico delicado que alivia tensões da face, estimula a sensação de frescor e valoriza o autocuidado.',
    iconKey: 'flower',
  },
];

export interface DifferentialItem {
  id: string;
  number: string;
  title: string;
  description: string;
  iconKey: 'user' | 'home' | 'heart-handshake' | 'leaf' | 'accessibility';
}

export const DIFFERENTIALS: DifferentialItem[] = [
  {
    id: 'atendimento-personalizado',
    number: '01',
    title: 'Atendimento personalizado',
    description: 'Cada plano de cuidado nasce da escuta atenta aos seus objetivos e características individuais.',
    iconKey: 'user',
  },
  {
    id: 'ambiente-acolhedor',
    number: '02',
    title: 'Ambiente acolhedor',
    description: 'Um espaço calmo, discreto e preparado para que cada visita seja um momento de tranquilidade.',
    iconKey: 'home',
  },
  {
    id: 'atencao-individualizada',
    number: '03',
    title: 'Atenção individualizada',
    description: 'Acompanhamento próximo antes, durante e após cada atendimento, com orientação clara.',
    iconKey: 'heart-handshake',
  },
  {
    id: 'saude-beleza-bem-estar',
    number: '04',
    title: 'Foco em saúde, beleza e bem-estar',
    description: 'Protocolos conduzidos com responsabilidade estética e respeito à sua naturalidade.',
    iconKey: 'leaf',
  },
  {
    id: 'acessibilidade',
    number: '05',
    title: 'Acessibilidade no local',
    description: 'Ambiente preparado para receber todos os pacientes com conforto, segurança e acessibilidade.',
    iconKey: 'accessibility',
  },
];
