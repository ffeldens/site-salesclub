/**
 * Estrutura do ecossistema Sales Club para a Home: reforça o posicionamento de
 * "ecossistema de crescimento comercial" (não apenas treinamentos) e o
 * recomendador por dor/etapa DREG (feedback Lucas + brief V1.1 P3.2).
 */

export type EcossistemaPilar = {
  titulo: string
  descricao: string
  itens: {
    label: string
    href: string
    externo?: boolean
    /** Categoria · público · formato, sem datas (ex.: "Programas Educacionais · Para ... · ..."). */
    rotulo?: string
  }[]
}

export const ecossistemaPilares: EcossistemaPilar[] = [
  {
    titulo: 'Aprender',
    descricao: 'Imersões presenciais, formação contínua e encontros pelo país.',
    itens: [
      {
        label: 'Imersão Sales Strategy',
        href: '/imersoes/sales-strategy',
        rotulo: 'Programas Educacionais · Para sócios, CEOs e diretores · 2 dias presenciais · São Paulo',
      },
      {
        label: 'Imersão Sales Leadership',
        href: '/imersoes/sales-leadership',
        rotulo: 'Programas Educacionais · Para gestores e líderes de vendas · 2 dias presenciais · São Paulo',
      },
      {
        label: 'Formação Sales Pro',
        href: '/sales-pro',
        rotulo: 'Programas Educacionais · Para profissionais de vendas · 12 meses · Online, individual',
      },
      {
        label: 'Universidade Sales Club',
        href: '/universidade',
        rotulo: 'Treinamento de times B2B · Para times de vendas de empresas · Plataforma white-label',
      },
      {
        label: 'Sales Club pelo Brasil',
        href: '/sales-club-pelo-brasil',
        rotulo: 'Eventos · Para sócios, fundadores e líderes comerciais · 1 dia, em cidades diferentes',
      },
    ],
  },
  {
    titulo: 'Implementar',
    descricao: 'Consultoria que estrutura a operação comercial com você.',
    itens: [
      {
        label: 'Máquina de Vendas',
        href: '/servicos/maquina-de-vendas',
        rotulo:
          'Consultoria em estruturação comercial · Para empresas B2B com operação comercial rodando · Implementação com squad dedicado',
      },
      {
        label: 'Diagnóstico Comercial (grátis)',
        href: '/servicos/diagnostico-comercial',
        rotulo: 'Ferramenta gratuita · Para gestores, diretores e founders · Online, cerca de 5 minutos',
      },
      {
        label: 'Corporate / Enterprise',
        href: '/corporate',
        rotulo: 'Corporate · Para grandes contas · In company, escopo sob medida',
      },
    ],
  },
  {
    titulo: 'Pertencer',
    descricao: 'Comunidade e conselho para crescer entre pares.',
    itens: [
      {
        label: 'ELITE — comunidade de empresários',
        href: '/elite',
        rotulo: 'Comunidade · Para empresários · Acesso por aplicação',
      },
      {
        label: 'ELITE Advisor — conselheiro dedicado',
        href: '/sales-advisory',
        rotulo: 'Conselho e mentoria · Para alunos membros da nossa Comunidade · Conselho consultivo e mentoria',
      },
    ],
  },
  {
    titulo: 'Espaço & Conteúdo',
    descricao: 'Sede própria e conteúdo que sustentam a comunidade.',
    itens: [
      {
        label: 'Sales Village (eventos e podcast)',
        href: 'https://salesvillage.com.br/',
        rotulo: 'Espaço · De 10 a 150 pessoas · Estrutura e serviço completos',
      },
      { label: 'Podcast & Conteúdo', href: '/podcast', rotulo: 'Conteúdo · Episódios e artigos' },
    ],
  },
]

/** Recomendador por dor → etapa DREG → trilha (P3.2). Ponte para o diagnóstico. */
export type DorRecomendacao = {
  dor: string
  etapa: 'Desenhar' | 'Recrutar' | 'Educar' | 'Gerenciar'
  recomendados: { label: string; href: string }[]
}

export const recomendadorDor: DorRecomendacao[] = [
  {
    dor: 'O crescimento ainda passa pela minha mesa.',
    etapa: 'Desenhar',
    recomendados: [
      { label: 'Sales Strategy', href: '/imersoes/sales-strategy' },
      { label: 'Máquina de Vendas', href: '/servicos/maquina-de-vendas' },
    ],
  },
  {
    dor: 'Não tenho as pessoas certas nas funções certas.',
    etapa: 'Recrutar',
    recomendados: [{ label: 'Máquina de Vendas', href: '/servicos/maquina-de-vendas' }],
  },
  {
    dor: 'Cada vendedor vende de um jeito; o bom resultado não se repete.',
    etapa: 'Educar',
    recomendados: [
      { label: 'Universidade · Sales Pro', href: '/universidade#sales-pro' },
      { label: 'Sales Leadership', href: '/imersoes/sales-leadership' },
    ],
  },
  {
    dor: 'Bato meta num mês, frustro no outro — e decido no achismo.',
    etapa: 'Gerenciar',
    recomendados: [
      { label: 'Sales Leadership', href: '/imersoes/sales-leadership' },
      { label: 'ELITE Advisor', href: '/sales-advisory' },
    ],
  },
]

export function getEcossistemaPilares(): EcossistemaPilar[] {
  return ecossistemaPilares
}

export function getRecomendadorDor(): DorRecomendacao[] {
  return recomendadorDor
}
