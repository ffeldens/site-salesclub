import type { Mentor, Faq } from '@/lib/content'

/**
 * Conteúdo dos serviços produtizados, migrado das landings atuais
 * (maquinadevendaslp.lovable.app e diagcom.lovable.app, embutidas via iframe
 * em salesclub.com.br/servicos/*). Corrige o `noindex` atual (CLAUDE.md §7).
 */

export type Fase = { numero: number; titulo: string; descricao: string; entregas?: string[] }

export type Servico = {
  slug: string
  titulo: string
  headline: string
  subtitulo: string
  /** Bloco answer-first (40–60 palavras) para SEO/GEO. */
  resumo: string
  descricao: string
  /** Tipo de oferta — define o CTA e o roteamento do lead. */
  tipo: 'implementacao' | 'ferramenta-gratuita'
  componentes?: { titulo: string; descricao: string }[]
  fases?: Fase[]
  squad?: Mentor[]
  diferenciais: string[]
  beneficios: string[]
  paraQuem: string[]
  faq: Faq[]
  ctaLabel: string
  ctaHref?: string
  /** Etapa DREG ('ciclo' = percorre as quatro etapas). */
  dreg?: string
  /** Frase de categoria exibida logo após o resumo (também no JSON-LD do serviço). */
  categoriaFrase?: string
  /** Parágrafo com cases nomeados; aceita links inline ([texto](/rota)). */
  casesDestaque?: string
  /** Blocos narrativos opcionais (página da Máquina de Vendas). */
  sinais?: BlocoLista & { fecho: string }
  custoOculto?: BlocoLista
  improvisoXEstrutura?: { titulo: string; abertura: string; linhas: [string, string][]; fecho: string }
  seisEntregas?: BlocoLista
  naPratica?: BlocoLista
}

export type BlocoLista = {
  titulo: string
  abertura: string
  itens: { titulo: string; texto: string }[]
}

export const servicos: Servico[] = [
  {
    slug: 'maquina-de-vendas',
    titulo: 'Máquina de Vendas',
    headline: 'Sua empresa vende. Mesmo quando você sai da sala.',
    subtitulo:
      'Um squad de 3 especialistas dedicado a estruturar a sua operação comercial — processos, pessoas, ferramentas e gestão — para gerar receita de forma previsível, escalável e independente de você.',
    resumo:
      'A Máquina de Vendas do Sales Club é um serviço de implementação com um squad de 3 especialistas que estrutura processos, pessoas, ferramentas e gestão da sua operação comercial. Em três fases — diagnóstico, implementação e operação assistida — você passa a gerar receita previsível e independente do dono.',
    descricao:
      'A Máquina de Vendas foi desenhada para empresas que já entenderam que precisam de estrutura e não querem mais esperar ter "tempo para implementar". O squad trabalha junto com você, do diagnóstico à operação assistida — implementação com você, não só para você.',
    tipo: 'implementacao',
    componentes: [
      { titulo: 'Estratégia de Vendas', descricao: 'Funil estratégico: ICP definido, oferta posicionada, canais por dados e metas conectadas ao planejamento.' },
      { titulo: 'Gestor de Clientes (Aquisição)', descricao: 'Geração de demanda: prospecção ativa e passiva, cadências de outbound e gestão de leads qualificados.' },
      { titulo: 'Gestão de Pessoas', descricao: 'Pessoas certas nas funções certas: perfil ideal por posição, contratação, onboarding e avaliação objetiva.' },
      { titulo: 'Capacitação Comercial', descricao: 'Playbook de vendas, scripts, mapa de objeções, trilha de treinamento e Universidade Interna.' },
      { titulo: 'Operações de Vendas', descricao: 'CRM, telefonia, dashboards, processos documentados, SLAs entre áreas e higiene de base.' },
      { titulo: 'Gestor de Vendas', descricao: 'Rotinas: 1:1, revisão de funil, revisão de previsão de vendas e avaliação de desempenho.' },
    ],
    fases: [
      {
        numero: 1,
        titulo: 'Análise e Diagnóstico',
        descricao: 'Reunião de partida, auditoria de ferramentas, matriz de risco e SWOT, entrevistas com a equipe, ICP por dados e plano de ação com metas e remuneração variável.',
        entregas: ['Diagnóstico completo', 'ICP definido', 'Análise SWOT e Matriz RFV', 'Planilha de CAC e LTV', 'Fluxograma do processo comercial', 'Projeção de metas e remuneração variável'],
      },
      {
        numero: 2,
        titulo: 'Implementação e Gestão',
        descricao: 'Seleção e implementação de ferramentas, painéis de performance, rotinas de gestão, configuração de CRM, treinamento de liderança e time, Manual Comercial, PDIs e Universidade Interna.',
        entregas: ['Ferramentas operacionais', 'Time treinado', 'Painéis de performance', 'Manual Comercial completo', 'Rotinas de gestão estruturadas', 'Acordos entre áreas documentados'],
      },
      {
        numero: 3,
        titulo: 'Operação Assistida',
        descricao: 'Monitoramento contínuo, revisão de remuneração e comissionamento, revisão de CAC e LTV ao fim do ciclo, ajustes finos em processos e recalibração de metas.',
        entregas: ['Plano de ação baseado em dados reais', 'Revisão de CAC e LTV', 'Recalibração de metas', 'Operação comercial rodando de forma autônoma'],
      },
    ],
    squad: [
      { nome: 'Thiago Bezerra', cargo: 'Estrategista de Vendas', bio: '15 anos na área comercial, de operação à liderança em tecnologia, educação, indústria e consultoria.' },
      { nome: 'Giovanna Galetto', cargo: 'Operações de Vendas', bio: 'Engenheira da Computação, pós em Liderança Estratégica, especialização em Ciência de Dados e IA. Pipedrive, HubSpot, RD Station, Bitrix24.' },
      { nome: 'Viviane Machado', cargo: 'Capacitação Comercial', bio: '+10 anos em T&D, com passagem pela Proteste e experiência em estruturação de máquinas de vendas.' },
    ],
    diferenciais: [
      'Squad dedicado: três especialistas complementares na sua operação',
      'Metodologia validada em mais de 800 empresas',
      'Materiais editáveis: tudo que é construído fica com a sua empresa',
      'Acompanhamento semanal com acesso direto ao time',
      'Ecossistema Sales Club: a mesma estrutura que formou +500 mil vendedores',
    ],
    beneficios: [
      'Receita previsível e independente da agenda do dono',
      'Papéis e responsabilidades definidos no time comercial',
      'Processos documentados e conhecimento que fica na empresa',
      'Ferramentas configuradas e time treinado',
    ],
    paraQuem: [
      'Empresas com operação rodando (time comercial, base de clientes, produto recorrente) a quem falta método',
      'Negócios que dependem do esforço individual do dono para crescer',
      'Sócios, CEOs, diretores e heads de vendas',
      'Empresas que já tentaram CRM ou treinamento isolado e não viram o resultado se sustentar, porque faltou processo por trás da ferramenta.',
    ],
    faq: [
      { pergunta: 'Para que tipo de empresa a Máquina de Vendas foi criada?', resposta: 'Para empresas com operação rodando — time comercial (mesmo pequeno), base de clientes e produto vendido de forma recorrente. O que falta é método. Se a empresa já gera receita mas depende de esforço individual para crescer, é esse o cenário que o squad estrutura.' },
      { pergunta: 'Quanto tempo dura o serviço?', resposta: 'São três fases (Diagnóstico; Implementação e Gestão; Operação Assistida). O tempo total varia conforme o tamanho e a complexidade, sempre com prazos realistas definidos no plano de ação da primeira fase.' },
      { pergunta: 'Vou precisar parar o dia a dia da empresa para participar?', resposta: 'Não. O squad tira esse peso. Você participa da reunião de partida, das revisões estratégicas semanais e das decisões importantes, enquanto a execução do dia a dia fica com os três especialistas.' },
      { pergunta: 'E se eu já tiver CRM ou outras ferramentas?', resposta: 'Melhor ainda. Na fase de diagnóstico o squad avalia o que manter, otimizar ou substituir. O objetivo é integrar o que existe ao método, não reinventar.' },
      { pergunta: 'Já tentei CRM ou treinamento e não funcionou. Dessa vez é diferente?', resposta: 'A causa mais comum é começar pela ferramenta. O trabalho aqui começa pelo processo: primeiro se define quem é o cliente ideal, como a venda acontece e quem faz o quê. Só então o CRM e o treinamento entram, configurados para sustentar esse processo. Sem isso, a ferramenta vira cadastro e o treinamento passa em poucas semanas.' },
      { pergunta: 'O que acontece com os materiais depois?', resposta: 'Tudo fica com a empresa: Manual Comercial, roteiros, painéis, fluxogramas, Universidade Interna e documentação, em formato editável. A independência da operação é objetivo central.' },
      { pergunta: 'O que acontece depois que o projeto termina?', resposta: 'A documentação completa, os materiais editáveis, os painéis e os rituais de gestão ficam com a empresa, e o seu time já opera com eles. A ideia é que a operação rode sem depender do squad. Se fizer sentido ter acompanhamento depois, isso se combina com o time do Sales Club, caso a caso.' },
    ],
    casesDestaque:
      'Na Mave, empresa de implementos rodoviários, a Máquina de Vendas substituiu a dependência de cerca de 15 representantes externos por um inside sales próprio e levou o faturamento a +114%. Na Vetlog, distribuidora de saúde animal, tirou o inside sales do modo receptivo e, com a Matriz RFV, reativou clientes em 4 meses, com inside sales +98%. Veja os cases da [Mave](/cases/mave) e da [Vetlog](/cases/vetlog).',
    categoriaFrase:
      'A Máquina de Vendas é uma consultoria em estruturação comercial: um squad dedicado desenha e implanta, junto com a sua empresa, o processo que sustenta a receita sem depender do improviso de ninguém. Vender não é talento. É processo.',
    sinais: {
      titulo: 'Você reconhece sua operação aqui?',
      abertura:
        'Operação que não cresce costuma ter problema de estrutura, não de mercado. Se você se vê em dois ou mais sinais abaixo, o improviso já está custando receita e tempo.',
      itens: [
        { titulo: 'A receita depende de uma ou duas pessoas.', texto: 'Quando um vendedor-chave sai, o resultado cai junto.' },
        { titulo: 'Cada vendedor vende de um jeito.', texto: 'Não há processo escrito, então nada se repete nem se ensina.' },
        { titulo: 'O vendedor novo demora para render.', texto: 'O método não é transmitido, e a entrada de cada pessoa vira tentativa e erro.' },
        { titulo: 'A receita do mês é surpresa.', texto: 'Sem previsibilidade, não dá para planejar contratação, caixa nem meta.' },
        { titulo: 'O dono ainda está vendendo.', texto: 'O sócio ou o CEO virou o gargalo da própria operação.' },
      ],
      fecho: 'Se isso descreve a sua empresa, o problema não é falta de esforço. É falta de estrutura.',
    },
    custoOculto: {
      titulo: 'O custo oculto da operação desorganizada',
      abertura: 'O improviso não aparece como linha no balanço. Ele aparece em quatro lugares.',
      itens: [
        { titulo: 'Você fica refém dos melhores vendedores.', texto: 'Se o conhecimento está na cabeça deles e não no processo, a saída de um talento derruba o resultado.' },
        { titulo: 'A margem some.', texto: 'Sem acompanhar custo de aquisição e valor do cliente, o investimento comercial vai para o lugar errado e a negociação vira concessão.' },
        { titulo: 'O time perde motivação.', texto: 'Sem método claro nem trilha de crescimento, os melhores profissionais procuram outro lugar.' },
        { titulo: 'O líder fica preso.', texto: 'Quem deveria cuidar de estratégia passa o dia fechando e salvando conta.' },
      ],
    },
    improvisoXEstrutura: {
      titulo: 'O que muda quando a venda deixa de ser improviso',
      abertura: 'Empresa estruturada vende com processo, não com herói. A diferença aparece em seis pontos.',
      linhas: [
        ['Cada vendedor com o seu método', 'Processo escrito, usado por todos'],
        ['Resultado preso a pessoas específicas', 'Time que funciona sem depender de talentos individuais'],
        ['Venda esporádica', 'Receita previsível'],
        ['Gestão no palpite', 'Decisão guiada por dados'],
        ['CRM vazio ou desatualizado', 'CRM em uso, com funil claro'],
        ['Liderança presa à operação', 'Liderança focada em estratégia'],
      ],
      fecho: 'Vender não é talento. É processo.',
    },
    seisEntregas: {
      titulo: 'Seis entregas que ficam na sua operação',
      abertura:
        'O resultado do projeto não é um relatório. É a operação funcionando e documentada, com material editável que pertence à empresa.',
      itens: [
        { titulo: 'Funil de vendas desenhado para a sua realidade.', texto: 'Etapas, critérios de passagem e responsáveis, feitos sobre o seu mercado e não sobre um modelo genérico.' },
        { titulo: 'Playbook comercial.', texto: 'Scripts, modelos e cadências prontos para o time usar e para o vendedor novo aprender.' },
        { titulo: 'CRM configurado, com painéis.', texto: 'A ferramenta ajustada ao processo, com painéis que sustentam a decisão do gestor.' },
        { titulo: 'Onboarding documentado.', texto: 'O caminho do vendedor novo escrito, para a entrada de cada pessoa não depender de improviso.' },
        { titulo: 'Rituais de gestão.', texto: 'Rotina de acompanhamento do time, com reuniões de equipe e 1:1 estruturados.' },
        { titulo: 'Documentação completa.', texto: 'Manual Comercial, fluxogramas e demais materiais, em formato editável, que ficam com a empresa.' },
      ],
    },
    naPratica: {
      titulo: 'Como funciona na prática',
      abertura: 'Você não precisa parar a operação para estruturar a operação. A execução fica com o squad. A sua parte é decidir.',
      itens: [
        { titulo: 'Formato.', texto: 'O squad trabalha junto com a sua empresa, não apenas para ela. A execução é do squad; a sua equipe participa dos pontos em que o conhecimento da casa faz diferença.' },
        { titulo: 'Sua participação.', texto: 'O dono ou o líder comercial participa da reunião de partida, das revisões semanais e das decisões importantes. O resto do tempo, o time segue vendendo.' },
        { titulo: 'Ritmo e suporte.', texto: 'Acompanhamento semanal com acesso direto ao squad ao longo das três fases.' },
        { titulo: 'O que fica com você.', texto: 'Todo o material produzido (manual, roteiros, painéis, fluxogramas, Universidade Interna e documentação) é da empresa, em formato editável.' },
      ],
    },
    ctaLabel: 'Quero estruturar minha operação',
    dreg: 'ciclo',
  },
  {
    slug: 'diagnostico-comercial',
    titulo: 'Diagnóstico Comercial',
    headline: 'Descubra onde sua operação comercial está perdendo vendas — e como corrigir agora.',
    subtitulo:
      'Em 5 minutos, receba um diagnóstico gratuito dos 8 pilares que movem (ou travam) o crescimento comercial da sua empresa, com score geral, análise pilar a pilar e recomendações práticas.',
    resumo:
      'O Diagnóstico Comercial do Sales Club é uma ferramenta gratuita de autoavaliação de maturidade comercial. Em cerca de 5 minutos você responde perguntas objetivas sobre 8 pilares de vendas e recebe, na hora, um score geral, a análise de cada pilar e recomendações práticas para priorizar melhorias.',
    descricao:
      'Uma ferramenta de autodiagnóstico gratuita, desenvolvida com base em centenas de diagnósticos aplicados em empresas. Compartilhe rapidamente o cenário da sua operação e receba um panorama completo dos 8 pilares do crescimento comercial.',
    tipo: 'ferramenta-gratuita',
    componentes: [
      { titulo: 'Perfil Ideal de Cliente (ICP)', descricao: 'Definição clara de ICP melhora a qualidade dos leads e a produtividade.' },
      { titulo: 'Geração de Leads', descricao: 'Inbound e outbound estruturados para um pipeline sempre abastecido.' },
      { titulo: 'Cadência de Prospecção', descricao: 'Cadência clara e ritmo de follow-ups.' },
      { titulo: 'Negociação e Fechamento', descricao: 'Técnicas de objeção e fechamento.' },
      { titulo: 'Monitoramento de Métricas', descricao: 'Ritual de análise de dados para melhores decisões.' },
      { titulo: 'Uso de CRM e Ferramentas', descricao: 'Adoção plena do CRM por todo o time.' },
      { titulo: 'Liderança e Gestão', descricao: 'Rituais de gestão e feedbacks regulares.' },
      { titulo: 'Treinamento e Desenvolvimento', descricao: 'Programa regular de desenvolvimento que reduz o turnover.' },
    ],
    fases: [
      { numero: 1, titulo: 'Informe seus dados', descricao: 'Nome, empresa, telefone e e-mail corporativo para personalizar o diagnóstico.' },
      { numero: 2, titulo: 'Avalie seu processo comercial', descricao: 'Perguntas objetivas divididas nos 8 pilares, em uma escala de 0 a 10.' },
      { numero: 3, titulo: 'Receba seu resultado na hora', descricao: 'Score geral, análise pilar a pilar e recomendações práticas — imediatamente.' },
    ],
    diferenciais: [
      '100% gratuito, sem cadastro prévio',
      'Resultado imediato, na própria tela',
      'Leva cerca de 5 minutos',
      'Metodologia baseada em centenas de diagnósticos aplicados',
    ],
    beneficios: [
      'Score geral de maturidade comercial',
      'Análise detalhada de cada um dos 8 pilares',
      'Recomendações práticas para priorizar melhorias',
      'Decisões baseadas em dados, não em intuição',
    ],
    paraQuem: [
      'Gestores comerciais',
      'Diretores de vendas',
      'Founders que querem entender a maturidade da operação',
    ],
    faq: [
      { pergunta: 'Para quem é este diagnóstico?', resposta: 'Para gestores comerciais, diretores de vendas e founders que querem entender o nível de maturidade da operação e identificar as principais alavancas de crescimento.' },
      { pergunta: 'Quanto tempo leva para completar?', resposta: 'Menos de 5 minutos. São perguntas objetivas, numa escala de 0 a 10, com base no cenário atual da sua operação.' },
      { pergunta: 'Preciso criar conta ou pagar alguma coisa?', resposta: 'Não. É 100% gratuito e sem cadastro prévio. Você informa dados básicos, responde e vê o resultado na hora.' },
      { pergunta: 'O que acontece depois que concluo o diagnóstico?', resposta: 'Você pode solicitar uma conversa com um especialista do Sales Club para aprofundar os resultados e montar um plano de ação personalizado.' },
      { pergunta: 'Minhas informações ficam seguras?', resposta: 'Sim. Os dados são usados exclusivamente para gerar o diagnóstico personalizado e, se solicitado, para contato. Não há compartilhamento com terceiros.' },
    ],
    ctaLabel: 'Quero meu diagnóstico gratuito',
    dreg: 'Desenhar',
  },
]

export function getServicos(): Servico[] {
  return servicos
}

export function getServico(slug: string): Servico | undefined {
  return servicos.find((s) => s.slug === slug)
}
