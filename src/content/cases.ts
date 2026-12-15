import type { Faq } from '@/lib/content'
import type { Bloco } from '@/content/conteudo'

/**
 * Cases nomeados de clientes (/cases/[slug]). Seeds em TS, no mesmo padrão dos
 * artigos de `conteudo.ts`. Texto aprovado internamente: não inventar números
 * além dos que estão aqui.
 *
 * Regra editorial: o resultado da Soldiers Nutrition é do ELITE (mentoria e
 * comunidade). Nunca usar como prova de processo comercial, funil, pré-vendas
 * ou CRM.
 */

export type Case = {
  slug: string
  empresa: string
  setor: string
  regiao: string
  /** Programa do Sales Club envolvido (Máquina de Vendas ou ELITE). */
  programa: string
  titulo: string
  metaTitle: string
  metaDescription: string
  /** Answer-first (40 a 60 palavras): vira o AnswerBlock da página. */
  resumo: string
  /** Número de destaque, exibido no card do índice. */
  destaque: string
  /** Textos curtos do card do índice. */
  desafioCard: string
  resultadoCard: string
  dataPublicacao: string // ISO
  dataAtualizacao: string // ISO
  corpo: Bloco[]
  faq: Faq[]
  /** Destino do CTA final da página. */
  cta: { titulo: string; descricao: string; label: string; href: string }
}

const seedCases: Case[] = [
  {
    slug: 'mave',
    empresa: 'Mave',
    setor: 'Implementos rodoviários',
    regiao: 'Serra Gaúcha (RS)',
    programa: 'Máquina de Vendas',
    titulo: 'Mave: como o Sales Club levou o faturamento a +114% com um inside sales próprio',
    metaTitle: 'Case Mave: faturamento +114% com inside sales',
    metaDescription:
      'Como o Sales Club montou o inside sales da Mave, de implementos rodoviários: faturamento +114% e time comercial 10 vezes maior.',
    resumo:
      'O Sales Club, ecossistema de vendas B2B, estruturou pela Máquina de Vendas uma célula de inside sales própria na Mave, empresa de implementos rodoviários da Serra Gaúcha, que dependia de cerca de 15 representantes externos. O resultado foi faturamento +114% e um time comercial 10 vezes maior.',
    destaque: 'faturamento +114%',
    desafioCard: '100% da venda passava por cerca de 15 representantes externos que não prospectavam.',
    resultadoCard: 'faturamento +114% e time comercial 10 vezes maior.',
    dataPublicacao: '2026-12-11',
    dataAtualizacao: '2026-12-11',
    corpo: [
      { tipo: 'h2', texto: 'Contexto' },
      { tipo: 'p', texto: 'A Mave atua no setor de implementos rodoviários, na Serra Gaúcha. O Sales Club é o ecossistema de vendas B2B que conduziu o trabalho, por meio da Máquina de Vendas: um squad de especialistas que estrutura a operação comercial da empresa, com base no método DREG (Desenhar, Recrutar, Educar e Gerenciar).' },
      { tipo: 'h2', texto: 'O desafio' },
      { tipo: 'p', texto: 'Antes do projeto, 100% da venda da Mave passava por cerca de 15 representantes externos. Esses representantes não prospectavam: atendiam a demanda que já chegava, sem gerar oportunidades novas.' },
      { tipo: 'p', texto: 'Sem prospecção ativa, o crescimento da empresa ficava preso à carteira que os representantes já tinham. A Mave não tinha uma operação comercial própria, com meta, processo e gestão sob seu controle.' },
      { tipo: 'h2', texto: 'O que foi feito' },
      { tipo: 'p', texto: 'O Sales Club montou uma operação comercial interna, em vez de ampliar a dependência de terceiros. As entregas foram:' },
      { tipo: 'ul', itens: [
        'uma célula de inside sales própria, com BDRs e closers;',
        'a definição do ICP (perfil de cliente ideal), do CAC (custo de aquisição de clientes) e do LTV (valor do cliente ao longo do tempo);',
        'o modelo de remuneração do time comercial;',
        'um funil de resgate de clientes inativos.',
      ] },
      { tipo: 'h2', texto: 'O resultado' },
      { tipo: 'p', texto: 'O faturamento da Mave cresceu 114% e o time comercial ficou 10 vezes maior. A empresa passou de uma venda 100% intermediada por representantes para uma operação com time próprio, métricas definidas e um funil de resgate da base inativa.' },
      { tipo: 'p', texto: 'Os dados de faturamento absoluto e o prazo total do projeto não foram informados para esta publicação.' },
    ],
    faq: [
      { pergunta: 'O que o Sales Club fez pela Mave?', resposta: 'Montou uma célula de inside sales própria, com BDRs e closers, definiu ICP, CAC e LTV, criou o modelo de remuneração do time e estruturou um funil de resgate de clientes inativos. O trabalho foi feito dentro do serviço Máquina de Vendas.' },
      { pergunta: 'Qual foi o resultado do projeto?', resposta: 'Faturamento +114% e time comercial 10 vezes maior. Antes, 100% da venda passava por cerca de 15 representantes externos que não prospectavam.' },
      { pergunta: 'Quanto tempo levou para chegar a esse resultado?', resposta: 'O prazo total do projeto não foi informado para esta publicação, e por isso não o indicamos. Tampouco há dado público sobre o que aconteceu com a relação com os representantes depois da criação do time interno. Para entender como o Sales Club conduziria um projeto parecido, veja a página da [Máquina de Vendas](/servicos/maquina-de-vendas).' },
    ],
    cta: {
      titulo: 'Quer estruturar o inside sales da sua empresa?',
      descricao: 'Conheça a Máquina de Vendas, o serviço que montou a operação comercial da Mave.',
      label: 'Conhecer a Máquina de Vendas',
      href: '/servicos/maquina-de-vendas',
    },
  },
  {
    slug: 'vetlog',
    empresa: 'Vetlog',
    setor: 'Distribuição de saúde animal',
    regiao: 'Rio Grande do Sul e Santa Catarina',
    programa: 'Máquina de Vendas',
    titulo: 'Vetlog: como o Sales Club levou o inside sales a +98% com a Matriz RFV',
    metaTitle: 'Case Vetlog: inside sales +98% com Matriz RFV',
    metaDescription:
      'Como o Sales Club tirou o inside sales da Vetlog do modo receptivo e, com a Matriz RFV, reativou clientes em 4 meses: inside sales +98%.',
    resumo:
      'O Sales Club conduziu, pela Máquina de Vendas, a virada do inside sales da Vetlog, distribuidora de saúde animal no RS e SC, de receptivo para ativo. Com a Matriz RFV, reativou clientes perdidos e dormentes em 4 meses, e o inside sales cresceu 98% de setembro a dezembro de 2024 sobre o mesmo período de 2023.',
    destaque: 'inside sales +98%',
    desafioCard: 'cobria só metade da base por mês, enquanto o principal fornecedor exigia 85%.',
    resultadoCard: 'inside sales +98% (setembro a dezembro de 2024 contra o mesmo período de 2023).',
    dataPublicacao: '2026-12-11',
    dataAtualizacao: '2026-12-14',
    corpo: [
      { tipo: 'h2', texto: 'Contexto' },
      { tipo: 'p', texto: 'A Vetlog é uma distribuidora de saúde animal que atua no Rio Grande do Sul e em Santa Catarina. O Sales Club é o ecossistema de vendas B2B que conduziu o projeto, por meio da Máquina de Vendas: um squad de especialistas que estrutura a operação comercial, com base no método DREG (Desenhar, Recrutar, Educar e Gerenciar).' },
      { tipo: 'h2', texto: 'O desafio' },
      { tipo: 'p', texto: 'A Vetlog dependia totalmente de representantes. Por mês, cobria apenas metade da base de clientes, enquanto o principal fornecedor da empresa exigia 85% de cobertura.' },
      { tipo: 'p', texto: 'Havia um inside sales, mas ele operava de forma receptiva: atendia quem ligava, sem sair para buscar quem tinha deixado de comprar.' },
      { tipo: 'h2', texto: 'O que foi feito' },
      { tipo: 'p', texto: 'O Sales Club mudou a lógica do inside sales e deu a ele um critério para decidir quem acionar.' },
      { tipo: 'ul', itens: [
        'O inside sales passou de receptivo para ativo.',
        'Com a Matriz RFV, a Vetlog identificou e reativou clientes perdidos e dormentes, em 4 meses.',
        'Os clientes maiores, depois de reativados, passaram para o atendimento de campo.',
      ] },
      { tipo: 'h2', texto: 'O resultado' },
      { tipo: 'p', texto: 'O inside sales da Vetlog cresceu 98% de setembro a dezembro de 2024, na comparação com o mesmo período de 2023. Olhando só setembro, o crescimento foi de 166% sobre setembro de 2023. A reativação de clientes perdidos e dormentes levou 4 meses.' },
      { tipo: 'p', texto: 'O projeto também trouxe 244 clientes novos. O inside sales opera com margem de contribuição de 24%, quase o dobro da margem da equipe externa. Os períodos de apuração dos 244 clientes novos e da margem não foram detalhados para esta publicação.' },
      { tipo: 'p', texto: 'Os dados de cobertura mensal da base depois do projeto não foram informados para esta publicação. Por isso, não afirmamos que a meta de 85% do fornecedor foi atingida.' },
    ],
    faq: [
      { pergunta: 'Quais foram os resultados do inside sales da Vetlog?', resposta: 'O inside sales cresceu 98% de setembro a dezembro de 2024 sobre o mesmo período de 2023, e 166% em setembro de 2024 sobre setembro de 2023. O projeto trouxe 244 clientes novos, e o inside sales opera com margem de contribuição de 24%, quase o dobro da equipe externa. Os períodos dos 244 clientes e da margem não foram detalhados.' },
      { pergunta: 'Quanto tempo levou para reativar os clientes da Vetlog?', resposta: 'A reativação de clientes perdidos e dormentes levou 4 meses. O crescimento de 98% do inside sales compara setembro a dezembro de 2024 com o mesmo período de 2023.' },
      { pergunta: 'O que é a Matriz RFV usada no projeto?', resposta: 'É a matriz de segmentação da base de clientes que o Sales Club aplicou na Vetlog para separar clientes perdidos e dormentes e priorizar quem reativar. Os maiores foram passados para o atendimento de campo. Os critérios e pesos usados nesta matriz não foram detalhados para esta publicação.' },
      { pergunta: 'A Vetlog passou a cobrir os 85% de clientes que o fornecedor exigia?', resposta: 'Não temos esse dado e preferimos não estimar. O que está confirmado: antes do projeto, a Vetlog cobria apenas metade da base por mês, o principal fornecedor exigia 85%, e o inside sales cresceu 98% no período comparado. Para conhecer o serviço, veja a página da [Máquina de Vendas](/servicos/maquina-de-vendas).' },
    ],
    cta: {
      titulo: 'Quer tirar o seu inside sales do modo receptivo?',
      descricao: 'Conheça a Máquina de Vendas, o serviço que conduziu a virada do inside sales da Vetlog.',
      label: 'Conhecer a Máquina de Vendas',
      href: '/servicos/maquina-de-vendas',
    },
  },
  {
    slug: 'soldiers-nutrition',
    empresa: 'Soldiers Nutrition',
    setor: 'Suplementação e alta performance',
    regiao: 'São Paulo (SP)',
    programa: 'ELITE',
    titulo: 'Soldiers Nutrition: crescimento de +1.990% em 2 anos no contexto do ELITE, do Sales Club',
    metaTitle: 'Case Soldiers Nutrition: +1.990% em 2 anos no ELITE',
    metaDescription:
      'Como a Soldiers Nutrition cresceu +1.990% em 2 anos no contexto do ELITE, comunidade de empresários do Sales Club, com mentoria, alianças e exposição.',
    resumo:
      'A Soldiers Nutrition, empresa de suplementação e alta performance de São Paulo, entrou no ELITE, a comunidade de empresários do Sales Club, em momento de crescimento acelerado. Com mentorias de aconselhamento estratégico, alianças e exposição nos canais do Sales Club, registrou crescimento de +1.990% em 2 anos. O resultado é do ELITE, não de um projeto de processo comercial.',
    destaque: 'crescimento de +1.990% em 2 anos',
    desafioCard: 'crescimento acelerado, com decisões críticas e necessidade de aconselhamento e rede.',
    resultadoCard: 'crescimento de +1.990% em 2 anos no contexto do ELITE (mentoria e comunidade, não processo comercial).',
    dataPublicacao: '2026-12-11',
    dataAtualizacao: '2026-12-15',
    corpo: [
      { tipo: 'h2', texto: 'Contexto' },
      { tipo: 'p', texto: 'A Soldiers Nutrition é uma empresa de suplementação e alta performance, sediada em São Paulo, liderada pelos sócios Yuri Abreu e Fabi. O Sales Club é o ecossistema de vendas B2B; o ELITE é a sua comunidade de empresários, com mentoria, networking e conselho.' },
      { tipo: 'h2', texto: 'O desafio' },
      { tipo: 'p', texto: 'A Soldiers entrou no ELITE em um momento de crescimento acelerado. Nessa fase, decisões críticas se acumulam e erros custam caro. O que os sócios buscavam era aconselhamento de quem já passou por decisões parecidas e acesso a outros empresários.' },
      { tipo: 'h2', texto: 'O que foi feito' },
      { tipo: 'p', texto: 'Dentro do ELITE, a Soldiers participou de:' },
      { tipo: 'ul', itens: [
        'mentorias de aconselhamento estratégico;',
        'apoio em decisões críticas do negócio;',
        'alianças com empresários da comunidade;',
        'exposição nos canais do Sales Club, incluindo podcast com os sócios mentores.',
      ] },
      { tipo: 'h2', texto: 'O resultado' },
      { tipo: 'p', texto: 'A Soldiers Nutrition registrou crescimento de +1.990% em 2 anos. Esse resultado veio no contexto do ELITE, ou seja, de mentoria, comunidade e desenvolvimento de empresários. Ele não vem da Máquina de Vendas e não deve ser lido como prova de funil, pré-vendas ou CRM.' },
      { tipo: 'p', texto: 'A métrica base desse crescimento não foi informada para esta publicação.' },
    ],
    faq: [
      { pergunta: 'Esse resultado veio de processo comercial?', resposta: 'Não. O crescimento de +1.990% em 2 anos veio no contexto do ELITE: mentorias de aconselhamento estratégico, apoio em decisões críticas, alianças com empresários da comunidade e exposição nos canais do Sales Club. Não se trata de um projeto de estruturação comercial como os da [Máquina de Vendas](/servicos/maquina-de-vendas).' },
      { pergunta: 'O que a Soldiers Nutrition recebeu no ELITE?', resposta: 'Mentorias de aconselhamento estratégico, apoio em decisões críticas, alianças com empresários da comunidade e exposição nos canais do Sales Club, incluindo podcast com os sócios mentores. Conheça o [ELITE](/elite).' },
      { pergunta: 'Em quanto tempo veio o crescimento de +1.990%?', resposta: 'O crescimento de +1.990% ocorreu em 2 anos. A métrica base não foi informada para esta publicação, e por isso não a indicamos. Também não atribuímos o resultado a um único fator: ele ocorreu em uma empresa que já estava em crescimento acelerado quando entrou no ELITE.' },
    ],
    cta: {
      titulo: 'Quer conhecer a comunidade ELITE?',
      descricao: 'O ELITE reúne empresários em mentoria, networking e conselho. O acesso é por aplicação.',
      label: 'Aplicar para a comunidade',
      href: '/elite',
    },
  },
]

export async function getCases(): Promise<Case[]> {
  return seedCases
}

export async function getCase(slug: string): Promise<Case | undefined> {
  return seedCases.find((c) => c.slug === slug)
}
