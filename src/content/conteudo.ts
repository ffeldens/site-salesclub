import type { PortableTextBlock } from '@portabletext/react'
import type { Faq } from '@/lib/content'
import { sanityClient } from '@/sanity/client'

/**
 * Artigos do blog (/conteudo). Lê do Sanity quando há conteúdo publicado;
 * caso contrário, usa os seeds em TS (fallback robusto — o site nunca quebra).
 * O corpo dos posts do Sanity vem em portable text (`body`); os seeds usam
 * blocos simples (`corpo`).
 */

export type Bloco =
  | { tipo: 'h2'; texto: string }
  | { tipo: 'p'; texto: string }
  | { tipo: 'h3'; texto: string }
  | { tipo: 'ul'; itens: string[] }
  | { tipo: 'ol'; itens: string[] }
  | { tipo: 'cta'; texto: string; href: string }

export type Post = {
  slug: string
  titulo: string
  resumo: string // answer-first (40–60 palavras)
  /** Opcional: título/descrição de meta quando diferem do H1/resumo. */
  metaTitle?: string
  metaDescription?: string
  categoria: string
  autor: string
  dataPublicacao: string // ISO
  dataAtualizacao: string // ISO
  /** Corpo dos seeds (blocos simples). */
  corpo?: Bloco[]
  /** Corpo vindo do Sanity (portable text). */
  body?: PortableTextBlock[]
  faq?: Faq[]
}

const seedPosts: Post[] = [
  {
    slug: 'presenca-online-para-assistentes-e-agentes-de-ia',
    titulo: 'Sua empresa aparece quando o comprador pergunta à IA quem resolve o problema dele?',
    metaTitle: 'Sua empresa aparece quando a IA indica fornecedores?',
    metaDescription:
      'O comprador B2B já pergunta ao ChatGPT quem resolve o problema dele. Veja como preparar seu site para as IAs e faça o teste gratuito do Sales Club.',
    resumo:
      'Cada vez mais compradores B2B perguntam a assistentes como ChatGPT, Perplexity, Claude e Gemini quem resolve o problema deles e recebem uma lista curta de finalistas. Quem não aparece nessa resposta não entra na rodada de propostas. Veja o que as IAs leem no seu site, os erros mais comuns e como começar.',
    categoria: 'Marketing e geração de demanda',
    autor: 'Sales Club',
    dataPublicacao: '2026-12-10',
    dataAtualizacao: '2026-12-10',
    corpo: [
      { tipo: 'p', texto: 'O diretor comercial de uma indústria precisa trocar de fornecedor de software. Ele não abre o Google. Abre o ChatGPT e escreve: "quais empresas no Brasil resolvem gestão de pipeline para operações de médio porte, e o que diferencia cada uma?". Em segundos, recebe um texto organizado, com três ou quatro nomes e um resumo de cada um.' },
      { tipo: 'p', texto: 'Sua empresa estava nessa lista? Se não estava, ela não perdeu uma posição no ranking. Ela saiu da conversa antes de começar.' },
      { tipo: 'p', texto: 'Essa é a mudança de comportamento que muitos negócios B2B ainda não perceberam. Uma parcela crescente dos compradores começa a pesquisa perguntando a assistentes de inteligência artificial, como ChatGPT, Perplexity, Claude e Gemini. E o que a IA responde depende do que ela consegue ler, entender e confiar sobre a sua empresa.' },
      { tipo: 'h2', texto: 'O que mudou no jeito de o comprador pesquisar?' },
      { tipo: 'p', texto: 'Antes, o comprador digitava uma palavra-chave, abria dez links e montava a própria opinião. Hoje, ele faz uma pergunta completa e recebe uma resposta pronta. A IA já leu os sites, já comparou as opções e entregou uma síntese.' },
      { tipo: 'p', texto: 'Na prática, o funil ficou mais estreito no começo. Quem não aparece na síntese não entra na rodada de propostas. E o comprador nem sabe que existiu uma opção melhor, porque ela nunca foi mencionada.' },
      { tipo: 'p', texto: 'Isso muda a pergunta que a liderança comercial precisa fazer. Não é mais só "estamos bem posicionados no Google?". É "o que as IAs dizem sobre nós quando alguém pergunta quem resolve o problema que a gente resolve?".' },
      { tipo: 'h2', texto: 'Por que o SEO tradicional não basta?' },
      { tipo: 'p', texto: 'SEO (Search Engine Optimization) é o conjunto de práticas para aparecer bem nos resultados de buscadores como o Google. Continua importante. Mas ele foi desenhado para uma pessoa que clica em links.' },
      { tipo: 'p', texto: 'Duas siglas novas entram em cena:' },
      { tipo: 'ul', itens: [
        '**AEO (Answer Engine Optimization):** preparar o conteúdo para que mecanismos de resposta, aqueles que entregam a resposta direta em vez de uma lista de links, consigam extrair e citar o que você diz.',
        '**GEO (Generative Engine Optimization):** preparar a presença da marca para ser lembrada e recomendada por IAs generativas, as que escrevem a resposta com base no que aprenderam e no que pesquisam na hora.',
      ] },
      { tipo: 'p', texto: 'Em linguagem de negócio: SEO te ajuda a ser encontrado. AEO e GEO ajudam a ser citado. São jogos parecidos, mas não idênticos. Um site pode ir muito bem no Google e ser praticamente invisível para uma IA.' },
      { tipo: 'h3', texto: 'O que as IAs realmente leem no seu site?' },
      { tipo: 'p', texto: 'Cinco pontos concentram a maior parte do problema.' },
      { tipo: 'p', texto: '**1. A permissão de acesso (robots.txt).** É um arquivo simples, na raiz do site, que diz aos robôs o que podem ou não ler. As IAs têm robôs próprios, com nomes como GPTBot, ClaudeBot e PerplexityBot. Se o arquivo bloqueia esses robôs, a IA não lê o seu site. Ponto.' },
      { tipo: 'p', texto: '**2. O arquivo llms.txt.** É uma proposta recente de boas práticas: um arquivo em texto simples que resume, para as IAs, quem é a empresa, o que faz e onde estão as páginas mais importantes. Ainda não é uma regra universal, e ninguém deve prometer que ele sozinho coloca você nas respostas. Mas é barato de fazer e ajuda a organizar a sua própria casa.' },
      { tipo: 'p', texto: '**3. Dados estruturados.** São marcações no código da página que dizem à máquina, sem ambiguidade: "isto é uma empresa, este é o endereço, este é o serviço, esta é a pergunta e esta é a resposta". Para a IA, é a diferença entre adivinhar e saber.' },
      { tipo: 'p', texto: '**4. Perguntas e respostas diretas.** As IAs são perguntadas em linguagem natural. Páginas que respondem de forma clara a perguntas reais do comprador, como "quanto tempo leva", "para quem serve", "como funciona", são muito mais fáceis de citar.' },
      { tipo: 'p', texto: '**5. Conteúdo com substância.** Texto genérico, cheio de adjetivo e sem exemplo concreto não dá à IA nada para citar. Quem tem caso, método, critério e opinião própria oferece material que vale a pena repetir.' },
      { tipo: 'h2', texto: 'O que muda com agentes de IA, e não só assistentes?' },
      { tipo: 'p', texto: 'Um assistente responde quando você pergunta. Um agente de IA faz o trabalho sozinho: recebe um objetivo, pesquisa em várias fontes, compara alternativas e volta com uma recomendação.' },
      { tipo: 'p', texto: 'Imagine pedir a um agente: "encontre fornecedores de consultoria comercial no Brasil, compare por método e por clientes atendidos, e me traga uma lista de três para eu chamar para reunião". O agente vai ler sites, cruzar informações e montar uma shortlist, a lista curta de finalistas. Ninguém na sua empresa saberá que essa pesquisa aconteceu.' },
      { tipo: 'p', texto: 'Isso muda três coisas.' },
      { tipo: 'p', texto: '**Quem decide é a leitura da máquina.** O agente não se impressiona com design nem com slogan. Ele procura informação clara, consistente e verificável. Se o preço, o público atendido ou o diferencial estão escondidos em PDF, em imagem ou em frases vagas, ele passa para o próximo.' },
      { tipo: 'p', texto: '**A comparação é automática.** Seu site será lido ao lado do de concorrentes. Quem explica melhor, com mais clareza e mais prova, sai na frente.' },
      { tipo: 'p', texto: '**A triagem acontece antes do contato.** Quando o lead chega, ele já chega com uma opinião formada por uma IA. Se você nunca entrou na shortlist, o lead simplesmente não existe, e o seu relatório de funil não mostra a perda.' },
      { tipo: 'h2', texto: 'Quais são os erros mais comuns?' },
      { tipo: 'p', texto: '**Bloquear os robôs de IA sem saber.** Acontece mais do que se imagina. Uma configuração herdada da agência, um plugin de segurança ou uma regra genérica barra os crawlers, os robôs que varrem a internet. A empresa acha que está protegendo o conteúdo e, na prática, está pedindo para não ser citada. Bloquear pode ser uma decisão legítima, mas precisa ser uma decisão, não um acidente.' },
      { tipo: 'p', texto: '**Ter um site que não responde nada diretamente.** A home diz "soluções inovadoras para o seu negócio". Mas para quem? Fazendo o quê? Com que resultado? Se um humano precisa de cinco cliques para entender, a IA provavelmente nem tenta.' },
      { tipo: 'p', texto: '**Conteúdo raso e igual ao dos outros.** Blog com texto genérico sobre "dez dicas de vendas" não diferencia ninguém. A IA tende a citar quem tem ponto de vista específico e exemplos concretos.' },
      { tipo: 'p', texto: '**Informação inconsistente.** O site diz uma coisa, o LinkedIn diz outra, os diretórios dizem uma terceira. A IA cruza fontes. Quando elas se contradizem, a confiança cai.' },
      { tipo: 'p', texto: '**Tratar o assunto como tarefa só da TI ou só do marketing.** Presença para IA é, no fundo, clareza de posicionamento: dizer com precisão o que você faz, para quem e com que prova. Isso é decisão da liderança comercial, e a parte técnica vem depois.' },
      { tipo: 'h2', texto: 'Como começar, na prática?' },
      { tipo: 'p', texto: 'Sem projeto grandioso. Cinco passos resolvem boa parte do básico.' },
      { tipo: 'ol', itens: [
        '**Pergunte às IAs.** Abra ChatGPT, Perplexity, Claude e Gemini e faça as perguntas que o seu comprador faria. Anote quem aparece, como a sua empresa é descrita e o que está errado ou ausente.',
        '**Cheque a permissão de acesso.** Peça a quem cuida do seu site para abrir o robots.txt e confirmar se os robôs de IA estão liberados ou bloqueados, e se isso foi escolha ou acidente.',
        '**Escreva as respostas que faltam.** Liste as dez perguntas que mais aparecem nas suas reuniões de venda e responda cada uma em uma página, em linguagem direta, com a resposta logo no começo.',
        '**Estruture o que já existe.** Dados estruturados, FAQ marcado e um llms.txt organizam o site para as máquinas sem mudar a cara dele para as pessoas.',
        '**Alinhe a mensagem em todos os lugares.** Site, LinkedIn, diretórios e materiais de venda precisam contar a mesma história sobre o que você faz.',
      ] },
      { tipo: 'h2', texto: 'Quer saber como o seu site está hoje?' },
      { tipo: 'p', texto: 'O Sales Club criou um **teste gratuito** que faz essa primeira leitura por você. Você informa o site e o de um concorrente, e recebe por e-mail, em minutos, uma avaliação técnica preliminar de como cada um está preparado para ser lido pelas IAs, com a comparação lado a lado.' },
      { tipo: 'cta', texto: 'Faça o teste gratuito agora', href: 'https://diagnostico.mudacao.com.br/aeo-geo?utm_source=blog&utm_medium=artigo&utm_campaign=aeo-geo' },
      { tipo: 'p', texto: 'É uma avaliação técnica do site, e é bom dizer o que ela não é: não mede o que as IAs efetivamente falam sobre a sua marca. Para isso existe o **relatório completo, pago**, que mede a presença real da marca nas respostas das IAs e compara com até três concorrentes. O teste gratuito mostra se a casa está arrumada. O relatório completo mostra se alguém está te encontrando lá dentro.' },
      { tipo: 'h2', texto: 'Por que isso é um tema de vendas, e não de tecnologia?' },
      { tipo: 'p', texto: 'Porque o que está em jogo é a primeira etapa do processo comercial: ser considerado. Se a sua empresa não entra na conversa onde o comprador forma a lista de finalistas, nenhum script de vendas, nenhum SDR e nenhuma proposta bem escrita vão corrigir isso depois.' },
      { tipo: 'p', texto: 'Ser lido pelas IAs é parte do processo comercial, assim como qualificar lead e conduzir a negociação. E, como todo processo, pode ser medido, corrigido e melhorado.' },
      { tipo: 'p', texto: 'Vendas não é talento. É processo.' },
    ],
    faq: [
      { pergunta: 'O que é AEO e o que é GEO?', resposta: 'AEO (Answer Engine Optimization) é o trabalho de preparar o conteúdo para que mecanismos que entregam respostas diretas consigam extrair e citar o que a sua empresa diz. GEO (Generative Engine Optimization) é o trabalho de fazer a marca ser lembrada e recomendada por IAs generativas, como ChatGPT, Perplexity, Claude e Gemini. Na prática, os dois buscam o mesmo resultado: sua empresa aparecer, bem descrita, quando alguém pergunta a uma IA quem resolve determinado problema.' },
      { pergunta: 'Se meu SEO está bom, minha empresa já aparece nas IAs?', resposta: 'Não necessariamente. SEO bom ajuda, porque as IAs também consultam a web. Mas um site pode estar bem posicionado no Google e bloquear os robôs de IA, não ter respostas diretas para as perguntas do comprador ou ter informações inconsistentes com o resto da internet. Os dois trabalhos se complementam, mas um não substitui o outro.' },
      { pergunta: 'O que o teste gratuito do Sales Club entrega?', resposta: 'É uma avaliação técnica preliminar do seu site, comparada com a de um concorrente que você escolher. Você recebe o resultado por e-mail, em minutos. Ele mostra como o site está preparado para ser lido pelas IAs. Para medir a presença real da marca nas respostas das IAs, existe o relatório completo, pago, que compara a empresa com até três concorrentes.' },
    ],
  },
  {
    slug: 'como-estruturar-programa-treinamento-vendas-corporativo',
    titulo: 'Como estruturar um programa de treinamento de vendas corporativo',
    resumo:
      'Um programa de treinamento de vendas corporativo eficaz vai além de palestras pontuais: combina diagnóstico da operação, trilhas por função, prática aplicada ao funil real, certificação e indicadores de impacto. Estruture em sete passos, do objetivo de negócio à medição de ROI, para transformar técnica isolada em comportamento padrão de alta performance.',
    categoria: 'Educação Corporativa',
    autor: 'Sales Club',
    dataPublicacao: '2026-06-22',
    dataAtualizacao: '2026-06-23',
    corpo: [
      { tipo: 'p', texto: 'Treinar o time comercial deixou de ser um evento isolado e virou uma capacidade contínua. Empresas que crescem com previsibilidade tratam o treinamento de vendas como um programa estruturado — com objetivo de negócio, método e medição — e não como uma palestra motivacional que se esquece na segunda-feira.' },
      { tipo: 'p', texto: 'Veja como estruturar um programa de treinamento de vendas corporativo que muda comportamento e aparece no resultado, em sete passos.' },
      { tipo: 'h2', texto: '1. Comece pelo objetivo de negócio' },
      { tipo: 'p', texto: 'Antes de escolher conteúdo, defina o resultado: aumentar a taxa de conversão, encurtar o ciclo de vendas, elevar o ticket médio ou reduzir a dependência de poucos vendedores. O objetivo guia toda a trilha e os indicadores.' },
      { tipo: 'h2', texto: '2. Diagnostique a maturidade da operação' },
      { tipo: 'p', texto: 'Mapeie onde estão os gargalos — ICP, geração de leads, prospecção, negociação, gestão. Um diagnóstico evita treinar o que já funciona e foca no que trava a receita.' },
      { tipo: 'h2', texto: '3. Desenhe trilhas por função' },
      { tipo: 'p', texto: 'Pré-vendas, vendedores, closers e líderes precisam de conteúdos diferentes. Trilhas por papel aumentam a relevância e aceleram a aplicação.' },
      { tipo: 'h2', texto: '4. Escolha formatos que mudam comportamento' },
      { tipo: 'ul', itens: ['Aula técnica (processo, scripts, passo a passo)', 'Treinamento prático com simulações (roleplay) e feedback', 'Mentoria e clínicas de correção de rota', 'Conteúdo on-demand para consulta e onboarding'] },
      { tipo: 'h2', texto: '5. Aplique na rotina, com o funil real' },
      { tipo: 'p', texto: 'O melhor laboratório é a própria operação: transforme leads e negociações reais em objeto de estudo. Aprendizado contextualizado gera ganho já no primeiro ciclo.' },
      { tipo: 'h2', texto: '6. Certifique e padronize' },
      { tipo: 'p', texto: 'Critérios claros (presença, aplicação prática e desempenho) transformam conhecimento em padrão de execução replicável por todo o time.' },
      { tipo: 'h2', texto: '7. Meça o impacto' },
      { tipo: 'p', texto: 'Acompanhe indicadores antes e depois (conversão, ciclo, ticket, ramp-up de novos vendedores). Sem medição, treinamento vira custo; com medição, vira investimento com ROI.' },
      { tipo: 'h2', texto: 'Treinamento pontual ou programa contínuo?' },
      { tipo: 'p', texto: 'Eventos pontuais geram pico de motivação que se dissipa. Programas contínuos, em ciclos, consolidam comportamento — é a diferença entre saber vender e bater meta todos os meses.' },
    ],
    faq: [
      { pergunta: 'Quanto tempo leva para ver resultado em um treinamento de vendas?', resposta: 'Com aplicação no funil real, há ganhos já no primeiro mês. A consistência de longo prazo vem com um programa contínuo, em ciclos, que consolida o comportamento.' },
      { pergunta: 'Treinamento in company ou aberto?', resposta: 'In company permite customizar para o seu contexto, ciclo de vendas e indicadores; programas abertos expõem o time a outras realidades. Operações que buscam padronização e impacto mensurável costumam priorizar o in company.' },
      { pergunta: 'Como medir o ROI do treinamento de vendas?', resposta: 'Compare indicadores antes e depois — taxa de conversão, ciclo de vendas, ticket médio e tempo de ramp-up de novos vendedores — e relacione o ganho de receita ao investimento.' },
    ],
  },
  {
    slug: 'educacao-corporativa-em-vendas',
    titulo: 'Educação corporativa em vendas: o que é e como implementar',
    resumo:
      'Educação corporativa em vendas é a estratégia de desenvolver continuamente a competência comercial de uma empresa — com trilhas estruturadas, método e cultura de aprendizado — em vez de treinamentos avulsos. Bem implementada, reduz a dependência de talentos isolados, padroniza a execução e sustenta o crescimento com previsibilidade.',
    categoria: 'Educação Corporativa',
    autor: 'Sales Club',
    dataPublicacao: '2026-06-20',
    dataAtualizacao: '2026-06-23',
    corpo: [
      { tipo: 'p', texto: 'Educação corporativa em vendas é o que separa empresas que dependem de poucos talentos das que constroem uma máquina comercial previsível. Em vez de treinamentos esporádicos, é um sistema contínuo de desenvolvimento — com método, trilhas e cultura de aprendizado integrados à rotina.' },
      { tipo: 'h2', texto: 'Por que sai na frente quem investe agora' },
      { tipo: 'p', texto: 'O interesse por educação corporativa e treinamento de vendas cresce de forma acelerada no Brasil. Estruturar a formação comercial cedo cria vantagem difícil de copiar: time padronizado, onboarding rápido e resultados consistentes.' },
      { tipo: 'h2', texto: 'Os pilares de uma educação corporativa em vendas que funciona' },
      { tipo: 'ul', itens: ['Trilhas por função (pré-vendas, vendas, liderança)', 'Conteúdo aplicado ao funil real, não cenários hipotéticos', 'Prática deliberada (roleplay) e feedback contínuo', 'Certificação e padronização de execução', 'Indicadores que ligam aprendizado a resultado'] },
      { tipo: 'h2', texto: 'Como implementar passo a passo' },
      { tipo: 'p', texto: 'Comece por um diagnóstico de maturidade comercial, defina objetivos de negócio, desenhe trilhas por papel, escolha formatos que mudam comportamento, aplique na rotina e meça o impacto. A consistência vem de operar em ciclos, não em eventos isolados.' },
      { tipo: 'h2', texto: 'Educação corporativa não é palestra' },
      { tipo: 'p', texto: 'Palestra inspira; educação corporativa transforma. A diferença está na disciplina de execução: método, prática e medição que fazem a nova técnica virar comportamento padrão.' },
    ],
    faq: [
      { pergunta: 'Qual a diferença entre treinamento de vendas e educação corporativa em vendas?', resposta: 'Treinamento costuma ser pontual; educação corporativa é um sistema contínuo de desenvolvimento, com trilhas, método e cultura de aprendizado integrados à operação para sustentar resultados no longo prazo.' },
      { pergunta: 'Por onde começar a educação corporativa em vendas?', resposta: 'Por um diagnóstico de maturidade comercial, que mostra os gargalos e prioriza onde a formação terá maior impacto na receita.' },
    ],
  },
  {
    slug: 'como-dar-previsibilidade-a-area-comercial',
    titulo: 'Como dar previsibilidade à área comercial em 4 pilares',
    resumo:
      'Previsibilidade comercial nasce de quatro pilares trabalhando juntos: processo definido, gestão por indicadores, pessoas capacitadas e tecnologia que sustenta a operação. Sem eles, a receita depende do esforço de poucos e oscila mês a mês — com eles, vira um sistema que opera com consistência.',
    categoria: 'Gestão Comercial',
    autor: 'Sales Club',
    dataPublicacao: '2026-06-10',
    dataAtualizacao: '2026-06-19',
    corpo: [
      { tipo: 'p', texto: 'A maioria das empresas que crescem no improviso chega a um teto: a receita passa a depender da agenda do dono ou de poucos vendedores. Dar previsibilidade significa transformar vendas em um sistema — e isso se constrói sobre quatro pilares.' },
      { tipo: 'h2', texto: '1. Processo comercial definido' },
      { tipo: 'p', texto: 'Um funil com etapas claras, critérios de passagem e padrões de abordagem reduz a variação entre pessoas e torna o resultado replicável.' },
      { tipo: 'h2', texto: '2. Gestão por indicadores' },
      { tipo: 'p', texto: 'Forecast, pipeline e metas acompanhados em rituais semanais permitem decidir com base em dados — não em achismo.' },
      { tipo: 'h2', texto: '3. Pessoas capacitadas' },
      { tipo: 'p', texto: 'Playbooks, trilhas de enablement e rotinas de 1:1 elevam o time e aceleram o onboarding de novos vendedores.' },
      { tipo: 'h2', texto: '4. Tecnologia que sustenta' },
      { tipo: 'p', texto: 'CRM higienizado, dashboards e automações (inclusive IA) liberam o time para vender e dão visibilidade à liderança.' },
      { tipo: 'h2', texto: 'Por onde começar' },
      { tipo: 'ul', itens: ['Diagnostique a maturidade atual da operação', 'Defina o funil e os indicadores prioritários', 'Estabeleça rituais de gestão semanais', 'Documente o playbook e capacite o time'] },
    ],
    faq: [
      { pergunta: 'Quanto tempo leva para ter previsibilidade?', resposta: 'Os primeiros ganhos aparecem em semanas com a organização de rituais e critérios; a consistência se consolida ao longo de alguns ciclos de gestão.' },
      { pergunta: 'Preciso de um CRM caro?', resposta: 'Não. O essencial é processo e disciplina de dados. Um CRM ajuda na execução, mas o método vem primeiro.' },
    ],
  },
  {
    slug: 'o-que-e-uma-maquina-de-vendas',
    titulo: 'O que é uma máquina de vendas (e como construir a sua)',
    resumo:
      'Uma máquina de vendas é uma operação comercial estruturada que gera receita de forma previsível e independente de pessoas específicas. Combina estratégia, aquisição, pessoas, capacitação, operações e gestão em um sistema integrado — em vez de depender do talento isolado de um vendedor ou da agenda do dono.',
    categoria: 'Estratégia',
    autor: 'Sales Club',
    dataPublicacao: '2026-06-05',
    dataAtualizacao: '2026-06-18',
    corpo: [
      { tipo: 'p', texto: 'O termo "máquina de vendas" descreve uma operação em que cada parte tem função clara e trabalha integrada às demais — de modo que a receita não dependa do esforço heroico de poucos.' },
      { tipo: 'h2', texto: 'Os componentes de uma máquina de vendas' },
      { tipo: 'ul', itens: ['Estratégia de vendas (ICP, oferta, canais, metas)', 'Aquisição e geração de demanda', 'Gestão de pessoas', 'Capacitação comercial', 'Operações de vendas (CRM, dashboards, SLAs)', 'Gestão de vendas (rituais e indicadores)'] },
      { tipo: 'h2', texto: 'Por que a maioria opera com 2 ou 3 componentes' },
      { tipo: 'p', texto: 'É comum encontrar empresas fortes em aquisição, mas frágeis em gestão e capacitação. A máquina só escala quando as seis frentes funcionam juntas.' },
    ],
  },
  {
    slug: 'okrs-em-vendas-por-onde-comecar',
    titulo: 'OKRs em vendas: por onde começar',
    resumo:
      'OKRs em vendas conectam objetivos qualitativos a resultados-chave mensuráveis, alinhando o time comercial à estratégia. Para começar, defina de 1 a 3 objetivos por ciclo, vincule 3 a 5 resultados-chave numéricos a cada um e sustente o avanço com check-ins semanais e rituais de gestão.',
    categoria: 'OKRs',
    autor: 'Sales Club',
    dataPublicacao: '2026-05-28',
    dataAtualizacao: '2026-06-15',
    corpo: [
      { tipo: 'p', texto: 'OKRs (Objectives and Key Results) dão foco e ritmo à área comercial, ligando a estratégia à execução do dia a dia.' },
      { tipo: 'h2', texto: 'Como estruturar' },
      { tipo: 'ul', itens: ['1 a 3 objetivos por ciclo (qualitativos e inspiradores)', '3 a 5 resultados-chave por objetivo (numéricos)', 'Check-ins semanais de progresso', 'Revisão e aprendizado ao fim de cada ciclo'] },
      { tipo: 'h2', texto: 'Erros comuns' },
      { tipo: 'p', texto: 'Transformar tarefas em OKRs, criar resultados sem número e não sustentar os rituais de acompanhamento são as falhas mais frequentes.' },
    ],
  },
]

const POSTS_QUERY = `*[_type == "post" && defined(slug.current)]|order(dataPublicacao desc){
  "slug": slug.current,
  titulo,
  resumo,
  "categoria": coalesce(categoria, "Conteúdo"),
  "autor": coalesce(autor, "Sales Club"),
  "dataPublicacao": string(dataPublicacao),
  "dataAtualizacao": coalesce(string(dataAtualizacao), string(dataPublicacao)),
  body,
  "faq": faq[]{pergunta, resposta}
}`

async function fetchSanityPosts(): Promise<Post[] | null> {
  try {
    const docs = await sanityClient.fetch<Post[]>(POSTS_QUERY)
    // Higiene: descarta rascunhos/testes do Studio (sem título/resumo ou com
    // slug auto-gerado tipo "page-2f06997a615504fd").
    const valid = (docs ?? []).filter(
      (p) => p.titulo && p.resumo && p.slug && !/^page-[0-9a-f]{8,}$/i.test(p.slug),
    )
    return valid.length > 0 ? valid : null
  } catch {
    return null
  }
}

export async function getPosts(): Promise<Post[]> {
  const fromSanity = await fetchSanityPosts()
  if (fromSanity) return fromSanity
  return [...seedPosts].sort((a, b) => (a.dataPublicacao < b.dataPublicacao ? 1 : -1))
}

export async function getPost(slug: string): Promise<Post | undefined> {
  const all = await getPosts()
  return all.find((p) => p.slug === slug)
}
