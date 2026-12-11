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
  | { tipo: 'ol'; itens: string[]; inicio?: number }
  | { tipo: 'cta'; texto: string; href: string }
  | { tipo: 'tabela'; cabecalho: string[]; linhas: string[][] }
  | { tipo: 'nota'; texto: string } // nota de rodapé em itálico (transparência/metodologia)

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
    slug: 'aeo-geo-o-que-medimos-7-mercados-brasileiros',
    titulo: 'AEO e GEO na prática: o que as IAs responderam em 7 mercados brasileiros',
    metaTitle: 'AEO e GEO: o que medimos em 7 mercados brasileiros',
    metaDescription:
      'Medimos 7 mercados em 4 IAs. Em alguns, a líder aparece em 90% das respostas; em outros, nenhuma chega a 6%. Veja os 4 padrões e o que fazer.',
    resumo:
      'Em dezembro de 2026, medimos 7 mercados brasileiros em 4 IAs, com 153 perguntas de comprador e 612 respostas analisadas. Em alguns setores, a marca líder aparece em até 90% das respostas; em outros, nenhuma chega a 6%. Quatro padrões se repetem, e eles mostram onde a visibilidade em IA já está decidida e onde ainda está em aberto.',
    categoria: 'AEO e GEO',
    autor: 'Sales Club',
    dataPublicacao: '2026-12-11',
    dataAtualizacao: '2026-12-11',
    corpo: [
      { tipo: 'p', texto: 'O comprador mudou de hábito. Antes de abrir o Google, uma parte dele já pergunta a um assistente de IA: "qual a melhor opção para o meu caso?". A resposta vem pronta, em texto corrido, com nomes de empresas e, muitas vezes, com uma opinião sobre cada uma. Quem não está nessa resposta não participa da conversa.' },
      { tipo: 'p', texto: 'Duas siglas descrevem o trabalho de estar nela. **AEO** (Answer Engine Optimization) é ser a resposta: ter o conteúdo e a estrutura de site que fazem um buscador ou assistente extrair a sua resposta direta para a pergunta do cliente. **GEO** (Generative Engine Optimization) é ser citado: aparecer pelo nome quando uma IA generativa, como ChatGPT, Perplexity, Claude ou Gemini, recomenda fornecedores. Na prática, é o mesmo esforço visto de dois ângulos: ser lido, entendido e lembrado por máquinas.' },
      { tipo: 'h2', texto: 'O que medimos, e como?' },
      { tipo: 'p', texto: 'Em 10 e 11 de dezembro de 2026, medimos sete mercados brasileiros com a mesma régua: varejo de moda, estruturação comercial B2B, consórcio, cooperativas de crédito, máquinas agrícolas na região do MATOPIBA, autopeças de linha pesada e vinhos de mesa. Em cada mercado, 21 a 23 perguntas que um comprador faria foram feitas a quatro IAs: ChatGPT, Perplexity, Claude e Gemini. Dois modelos respondem de memória, sem busca na web (gpt-4.1-mini e claude-haiku-5-5), e dois pesquisam na web ao vivo (sonar e gemini-3.5-flash-lite). Uma marca conta como citada quando seu nome ou domínio aparece no texto da resposta, ou quando seu domínio é citado como fonte. Só os motores com busca devolvem lista de fontes, o que tende a elevar a presença medida neles.' },
      { tipo: 'p', texto: 'Em cada mercado monitoramos quatro marcas (três no varejo de moda), escolhidas a partir de uma empresa âncora e de suas concorrentes diretas. Por política editorial, falamos de setores e não de empresas.' },
      { tipo: 'tabela', cabecalho: ['Setor', 'Respostas analisadas', 'Marca mais citada', 'Marca menos citada'], linhas: [
        ['Varejo de moda', '84', '74%', '58%'],
        ['Estruturação comercial B2B', '88', '5%', '0%'],
        ['Consórcio', '84', '70%', '18%'],
        ['Cooperativas de crédito', '84', '90%', '36%'],
        ['Máquinas agrícolas (MATOPIBA)', '92', '3%', '0%'],
        ['Autopeças de linha pesada', '92', '5%', '0%'],
        ['Vinhos de mesa', '88', '58%', '3%'],
      ] },
      { tipo: 'p', texto: 'Em cada setor, comparamos quatro marcas (três no varejo de moda). A tabela mostra a presença da mais citada e da menos citada: o percentual de respostas que citam a marca.' },
      { tipo: 'h2', texto: 'Padrão 1: marca de massa vive na memória da IA' },
      { tipo: 'p', texto: 'No varejo de moda, as duas líderes aparecem em 74% das respostas. Nas cooperativas de crédito, a líder chega a 90% e a segunda a 89%. No consórcio, a mais citada fica em 70%. São mercados de consumo amplo, com marcas conhecidas há décadas.' },
      { tipo: 'p', texto: 'A leitura é que décadas de fama viram presença na memória dos modelos. Nos motores que respondem sem pesquisar, essas marcas aparecem com frequência. Quem chega depois nesses mercados não conta com a mesma fama. O caminho é outro, e passa por conteúdo claro e por fontes confiáveis.' },
      { tipo: 'h2', texto: 'Padrão 2: no B2B e no regional, o que existe é um vácuo' },
      { tipo: 'p', texto: 'Na estruturação comercial B2B, nas máquinas agrícolas do MATOPIBA e nas autopeças de linha pesada, nenhuma das marcas monitoradas chegou a 6% (o teto foi 5,4%). Em várias perguntas, nenhuma das quatro marcas do painel foi citada por nenhum dos quatro motores. A IA respondeu à pergunta sem recomendar nenhuma delas; em parte das respostas, citou outras empresas, que não estavam no nosso painel e por isso não medimos.' },
      { tipo: 'p', texto: 'Isso inclui o nosso próprio caso: no painel de estruturação comercial B2B, o Sales Club apareceu em 0 das 88 respostas. Re-medimos em 11 de dezembro com o domínio oficial do site, para descartar erro de medição: 0 de 92. Medimos a casa também.' },
      { tipo: 'p', texto: 'Um vácuo é uma oportunidade, não uma garantia. Quando nenhum fornecedor ocupa a resposta, quem publicar primeiro o conteúdo claro e estruturado que responde à pergunta do comprador tende a ter vantagem, porque não há incumbente a desbancar. Mas não podemos afirmar que isso se traduz em citação, e o efeito varia entre motores.' },
      { tipo: 'h2', texto: 'Padrão 3: na mesma categoria, as distâncias são enormes' },
      { tipo: 'p', texto: 'Nas cooperativas de crédito, a líder aparece em 90% das respostas e a quarta colocada em 36%. Nos vinhos de mesa, as duas marcas nacionais de maior alcance aparecem em 49% e 58%, enquanto as duas regionais ficam em 3% e 6%.' },
      { tipo: 'p', texto: 'A lição: visibilidade em IA não acompanha automaticamente o tamanho da empresa nem a qualidade do produto. Ela acompanha o quanto a empresa está presente, de forma legível, nas fontes que os modelos leem e lembram. Uma empresa regional boa pode estar quase invisível em uma pergunta como "quais as melhores vinícolas de vinhos acessíveis?".' },
      { tipo: 'h2', texto: 'Padrão 4: marca forte na busca pode ser fraca na memória' },
      { tipo: 'p', texto: 'Em alguns casos, a mesma marca tem presenças muito diferentes conforme o motor. No consórcio, uma administradora foi citada em 5% das respostas de um modelo que responde de memória, mas em 52% e 57% nos dois modelos que pesquisam na web. Entre as cooperativas de crédito, a quarta colocada apareceu em 5% das respostas de um modelo de memória e em 62% das de um modelo com busca.' },
      { tipo: 'p', texto: 'Isso sugere que conteúdo bem posicionado já funciona quando a IA pesquisa, e que a presença na "cabeça" dos modelos vem depois. Mas o padrão não é uniforme. No varejo de moda, o motor com busca ao vivo teve a menor presença para as três marcas medidas. E parte da diferença é a própria regra de contagem: domínio citado como fonte conta como menção, e só os motores com busca devolvem fontes. A comparação também envolve quatro modelos de quatro fornecedores, uma rodada e números pequenos por célula, então o que vale é a direção, não a precisão.' },
      { tipo: 'h2', texto: 'O que fazer com isso?' },
      { tipo: 'p', texto: 'Seis ações concretas, em duas trilhas. Nenhuma promete resultado: elas aumentam a chance de ser lido e citado. E um aviso honesto antes da lista: nota técnica alta não garante citação. No painel B2B, o nosso próprio site tinha a melhor avaliação técnica do grupo e presença zero nas respostas. A trilha técnica abre a porta; quem entra na resposta é o conteúdo e a reputação.' },
      { tipo: 'p', texto: '**Trilha técnica**' },
      { tipo: 'ol', itens: [
        '**Confira o que o seu robots.txt permite.** Libere os robôs de busca e resposta de IA que você quer que leiam o site. Bloquear robôs de treinamento é uma escolha legítima e independente.',
        '**Verifique se o firewall barra leitores automatizados.** Um robots.txt liberado no papel pode não valer se a proteção do site bloqueia as requisições.',
        '**Marque o conteúdo com dados estruturados** (organização, produtos, serviços, perguntas e respostas) e revise-os de tempos em tempos. Um evento vencido em um dado estruturado é um exemplo comum de descuido.',
      ] },
      { tipo: 'p', texto: '**Trilha de conteúdo**' },
      { tipo: 'ol', inicio: 4, itens: [
        '**Publique a resposta direta para as perguntas do seu comprador.** Páginas objetivas, em linguagem simples, com a resposta nas primeiras linhas.',
        '**Cuide das fontes externas.** Os modelos com busca leem avaliações, imprensa, diretórios e redes. O que existe fora do seu site também forma a opinião da IA.',
        '**Meça de novo, com regularidade.** Respostas de IA variam e os motores mudam. Um retrato isolado não basta.',
      ] },
      { tipo: 'p', texto: 'Para uma leitura técnica detalhada, veja o artigo sobre [presença online para assistentes e agentes de IA](https://salesclub.com.br/conteudo/presenca-online-para-assistentes-e-agentes-de-ia). Para um exemplo de medição aplicada a um setor, veja o [teste das IAs no varejo de moda](https://salesclub.com.br/conteudo/varejo-moda-teste-ias-tres-maiores-varejistas).' },
      { tipo: 'h2', texto: 'Como podemos ajudar?' },
      { tipo: 'p', texto: 'Em três passos, do mais leve ao mais completo:' },
      { tipo: 'ol', itens: [
        '**Teste gratuito.** Uma avaliação técnica do seu site, com nota de 0 a 100 para a preparação para IAs. Ele não mede se você é citado nas respostas. [Faça o teste gratuito](https://diagnostico.mudacao.com.br/aeo-geo?utm_source=blog&utm_medium=artigo&utm_campaign=aeo-geo-sintese).',
        '**Relatório completo.** A medição real, como a deste artigo: perguntas de comprador do seu mercado feitas a vários motores de IA, com o placar de quem é citado e onde.',
        '**Diagnóstico comercial do Sales Club.** Para quem quer estruturar a casa toda, não só a visibilidade: [conheça o diagnóstico comercial](https://salesclub.com.br/servicos/diagnostico-comercial).',
      ] },
      { tipo: 'p', texto: 'Vendas não é talento. É processo. Visibilidade em IA também: dá para medir, corrigir e acompanhar.' },
      { tipo: 'nota', texto: 'Nota metodológica: medições feitas em 10 e 11 de dezembro de 2026, uma rodada por mercado, com 21 a 23 perguntas por mercado em quatro motores de IA (ChatGPT e Claude responderam de memória, sem busca na web; Perplexity e Gemini pesquisaram na web; os modelos medidos são versões econômicas acessadas por API e não reproduzem os aplicativos de consumo; o aplicativo do ChatGPT, por exemplo, busca na web por padrão). Conta como menção o nome da marca ou o domínio no texto, e também o domínio citado como fonte, o que só existe nos motores com busca. A detecção pelo nome pode contar homônimos: uma marca com nome de cidade ou de grupo maior pode sair com presença inflada. As perguntas foram geradas a partir do perfil de uma empresa âncora de cada setor, o que pode inclinar os temas a favor dela. O resultado é um retrato do momento: respostas de IA variam entre consultas, e o número de respostas por célula é pequeno. As empresas medidas não são nomeadas, por política editorial. Se você representa uma empresa de algum desses setores e quer apontar uma correção, escreva para felipe@feldens.com.' },
    ],
    faq: [
      { pergunta: 'Qual a diferença entre AEO e GEO?', resposta: 'AEO é ser a resposta: estruturar conteúdo e site para que buscadores e assistentes extraiam a sua resposta direta. GEO é ser citado: aparecer pelo nome nas respostas de IAs generativas. Na prática, as ações se sobrepõem e o trabalho é conjunto.' },
      { pergunta: 'Uma empresa pequena ou regional consegue aparecer nas respostas de IA?', resposta: 'Nas nossas medições, as empresas regionais tiveram presença baixa, mas em três mercados nenhuma das marcas monitoradas chegou a 6%. Isso indica que há espaço aberto, mas não garante resultado. Depende do conteúdo publicado, das fontes externas e do motor consultado.' },
      { pergunta: 'Basta liberar os robôs de IA no robots.txt?', resposta: 'Não necessariamente. O robots.txt declara a política, mas firewall e CDN podem barrar leitores automatizados por conta própria. Além disso, ser lido não é o mesmo que ser citado: a citação depende também de reputação, de fontes externas e do conteúdo.' },
    ],
  },
  {
    slug: 'sistemas-de-ensino-teste-ias-quem-aparece',
    titulo: 'Sistemas de ensino no teste das IAs: quem o mantenedor encontra quando pergunta qual escolher?',
    metaTitle: 'Sistemas de ensino nas IAs: 4 marcas, 4x de distância',
    metaDescription:
      'Medimos 92 respostas de 4 IAs sobre sistemas de ensino: o mais citado aparece em 48%, o menos citado em 12%. E cada motor mostra um mercado.',
    resumo:
      'Em 11/12/2026, quatro IAs responderam 23 perguntas de mantenedores de escola particular sobre sistemas de ensino. Entre quatro fornecedores de oferta parecida, o mais citado aparece em 48% das 92 respostas e o menos citado em 12%. Um deles tem 9% no ChatGPT e de 48% a 65% nos demais. Cada motor mostra um mercado diferente.',
    categoria: 'AEO e GEO',
    autor: 'Sales Club',
    dataPublicacao: '2026-12-11',
    dataAtualizacao: '2026-12-11',
    corpo: [
      { tipo: 'p', texto: 'Um mantenedor de escola particular abre o ChatGPT e pergunta: "quais as melhores empresas de sistema de ensino para escolas particulares no Brasil?". Recebe uma lista de nomes, com um parágrafo sobre cada um. Se pergunta a outra IA, recebe outra lista.' },
      { tipo: 'p', texto: 'Medimos quem aparece nessas listas. Escolhemos o mercado de sistemas de ensino para escolas particulares porque ele não é nem um vácuo, em que quase ninguém é citado, nem um mercado dominado por uma marca só. É o meio de tabela: quatro fornecedores com ofertas parecidas, todos conhecidos pelos compradores, todos com site tecnicamente razoável. Não nomeamos as empresas, por política editorial: são o sistema A, B, C e D.' },
      { tipo: 'p', texto: 'O setor é só o caso ilustrativo: a pergunta vale para qualquer empresa que vende para outras e disputa a mesma lista de fornecedores.' },
      { tipo: 'h2', texto: 'Como foi feita a medição?' },
      { tipo: 'p', texto: 'Em 11/12/2026, a ferramenta de visibilidade em IA do Sales Club gerou 23 perguntas que um mantenedor ou diretor de escola faria, em quatro estágios da compra: descoberta (7 perguntas), consideração (6), comparação (5) e decisão (5). Cada pergunta foi feita a quatro modelos:' },
      { tipo: 'ul', itens: [
        '**gpt-4.1-mini** (OpenAI) e **claude-haiku-5-5** (Anthropic), que responderam de memória, sem busca na web;',
        '**sonar** (Perplexity) e **gemini-3.5-flash-lite** (Google), com busca na web ativa.',
      ] },
      { tipo: 'p', texto: 'Abaixo, chamamos os modelos de ChatGPT, Claude, Perplexity e Gemini. São versões econômicas acessadas por API. Não reproduzem os aplicativos de consumo, que podem se comportar de outro jeito, inclusive buscando na web.' },
      { tipo: 'p', texto: 'Uma marca conta como citada quando seu nome **ou** domínio aparece na resposta. O domínio citado como fonte também conta, e só os motores com busca devolvem fontes, o que os favorece. São 92 respostas por marca (23 perguntas vezes 4 modelos), em uma única rodada.' },
      { tipo: 'h2', texto: 'Quem as IAs citam quando o mantenedor pergunta?' },
      { tipo: 'tabela', cabecalho: ['Marca', 'Presença nas respostas', 'Share of voice'], linhas: [
        ['Sistema A', '48% (44 de 92)', '38%'],
        ['Sistema B', '43% (40 de 92)', '34%'],
        ['Sistema C', '23% (21 de 92)', '18%'],
        ['Sistema D', '12% (11 de 92)', '9%'],
      ] },
      { tipo: 'p', texto: 'Presença é o percentual de respostas que citam a marca. Share of voice é a fatia de cada marca no total de citações entre as quatro.' },
      { tipo: 'p', texto: '**Entre o mais citado e o menos citado, a distância é de quatro vezes.** Os sistemas A e B formam um pelotão de frente, com cinco pontos percentuais entre eles, e C e D ficam bem atrás.' },
      { tipo: 'p', texto: 'O que separa os quatro não parece ser a oferta. Nas perguntas diretas, os modelos descreveram todos de forma parecida: material estruturado, plataforma digital, avaliações, suporte pedagógico, foco em vestibular. Por que a distância existe, uma rodada não responde. Só mostra que ela existe.' },
      { tipo: 'h2', texto: 'O que muda de um motor para outro?' },
      { tipo: 'tabela', cabecalho: ['Modelo', 'Sistema A', 'Sistema B', 'Sistema C', 'Sistema D'], linhas: [
        ['ChatGPT (sem busca)', '43%', '9%', '4%', '0%'],
        ['Perplexity (com busca)', '48%', '52%', '30%', '17%'],
        ['Claude (sem busca)', '65%', '65%', '26%', '0%'],
        ['Gemini (com busca)', '35%', '48%', '30%', '30%'],
      ] },
      { tipo: 'p', texto: 'Cada célula tem 23 respostas. Uma pergunta a mais ou a menos mexe a célula em quatro pontos.' },
      { tipo: 'p', texto: 'O mercado muda de cara conforme o motor. No ChatGPT, o sistema A lidera com 43% e os outros três somam quase nada. No Claude, A e B empatam em 65%. No Perplexity e no Gemini, o sistema B passa o A.' },
      { tipo: 'p', texto: 'O sistema D mostra outro padrão: 0% nos dois modelos sem busca, e de 17% a 30% nos dois com busca. Ele só aparece quando o motor vai à web. O sistema C também é raro de memória (4% e 26%) e chega a 30% nos motores com busca.' },
      { tipo: 'h2', texto: 'O que significa ter 9% no ChatGPT e de 48% a 65% nos demais?' },
      { tipo: 'p', texto: 'É o achado mais curioso da rodada. O sistema B é citado em 9% das respostas do ChatGPT, e em 52%, 65% e 48% nos outros três motores. O sistema A, ao contrário, é forte em todos, inclusive no ChatGPT sem busca, com 43%.' },
      { tipo: 'p', texto: 'Duas leituras fáceis, e nenhuma se sustenta. "O ChatGPT não conhece o sistema B": quando perguntamos diretamente sobre ele, o ChatGPT o descreveu como um sistema de alta qualidade. Conhece, e mesmo assim o deixa fora das listas. "Os modelos sem busca não conhecem o B": o Claude, também sem busca, o cita em 65% das respostas, e ao ser perguntado diretamente disse não ter informações verificadas sobre a empresa.' },
      { tipo: 'p', texto: 'Os dois casos apontam para a mesma coisa: **conhecer uma marca quando alguém digita o nome dela e incluí-la numa lista de recomendações são comportamentos diferentes**. É uma observação de uma rodada, com uma resposta direta por motor, não uma regra.' },
      { tipo: 'p', texto: 'Há uma leitura compatível com os dados, sem ser provada. Nos dois motores com busca, o sistema B aparece em metade das respostas, o que combina com a ideia de que o conteúdo publicado já trabalha por ele, enquanto a presença no ChatGPT ainda é baixa. Não sabemos quais fontes cada motor usou, e esta rodada não testa isso.' },
      { tipo: 'p', texto: 'A consequência prática independe da causa: o mantenedor que usa um motor vê um mercado, o que usa outro vê outro. Medir um único motor é olhar uma fatia.' },
      { tipo: 'h2', texto: 'O site bem preparado explica a posição?' },
      { tipo: 'p', texto: 'Não nesta rodada. Na leitura técnica pública, os quatro sites liberam os robôs de busca das IAs, têm sitemap, HTTPS e dados estruturados. As notas de prontidão para IAs (GEO, de 0 a 100) foram 65 para o sistema A, 85 para o B, 97 para o C e 85 para o D.' },
      { tipo: 'p', texto: 'O mais citado tem a menor nota, e o de maior nota é o terceiro no placar. A nota mede a preparação do site, não a reputação nem as fontes externas que os motores consultam. Ela diz que **estar tecnicamente pronto não basta para entrar na lista**.' },
      { tipo: 'h2', texto: 'Em que ponto da compra as quatro somem?' },
      { tipo: 'p', texto: 'A presença cai quando a pergunta chega perto da assinatura. Nas 5 perguntas de decisão, o sistema B aparece em 30% das respostas, o A em 20%, e C e D em 0%. Na comparação, os mesmos quatro chegam a 55%, 70%, 40% e 20%.' },
      { tipo: 'p', texto: 'Duas perguntas ficaram sem nenhuma marca nos quatro motores: quanto tempo leva migrar de sistema sem prejudicar os alunos, e como fazer um piloto antes de fechar contrato anual. São dúvidas de quem está prestes a decidir, e nesta rodada ninguém as respondia.' },
      { tipo: 'h2', texto: 'O que um gestor B2B pode tirar disso?' },
      { tipo: 'p', texto: 'Três coisas, sem promessa de resultado.' },
      { tipo: 'p', texto: '**Medir por motor, não em média.** O placar agregado esconde que a mesma marca vai de 9% a 65% conforme o modelo.' },
      { tipo: 'p', texto: '**Separar "conhecem a minha marca" de "me recomendam".** Uma boa resposta quando se digita o nome da empresa não diz se ela entra na lista de quem ainda não sabe a quem procurar.' },
      { tipo: 'p', texto: '**Olhar o fim do funil.** Implantação, migração, piloto e contrato são as dúvidas de quem está perto de comprar, e foi onde menos marcas apareceram.' },
      { tipo: 'h2', texto: 'E a sua empresa, como aparece?' },
      { tipo: 'p', texto: 'Quando um comprador pede a uma IA uma lista de fornecedores da sua categoria, quem está nela? Muda de um motor para o outro? E o que cada um diz sobre vocês?' },
      { tipo: 'p', texto: 'Vendas não é talento. É processo. Visibilidade em IA também: dá para medir, comparar entre motores e acompanhar.' },
      { tipo: 'p', texto: 'O teste gratuito faz uma avaliação técnica do seu site, com nota de 0 a 100 para a preparação para IAs. Ele não mede se você é citado nas respostas: essa medição, como a deste artigo, está no relatório completo.' },
      { tipo: 'p', texto: 'Faça o teste gratuito: [https://diagnostico.mudacao.com.br/aeo-geo](https://diagnostico.mudacao.com.br/aeo-geo?utm_source=blog&utm_medium=artigo&utm_campaign=aeo-geo-ensino)' },
      { tipo: 'p', texto: 'Para transformar o resultado em rotina comercial, conheça o [diagnóstico comercial do Sales Club](https://salesclub.com.br/servicos/diagnostico-comercial). E, para entender por que a presença em IA virou assunto de vendas, leia o artigo da série: [presença online para assistentes e agentes de IA](https://salesclub.com.br/conteudo/presenca-online-para-assistentes-e-agentes-de-ia).' },
      { tipo: 'nota', texto: 'Nota metodológica e de transparência: esta é uma análise independente feita pela ferramenta de visibilidade em IA do Sales Club, sem relação comercial com as empresas analisadas, quatro fornecedores de sistemas de ensino para escolas particulares que optamos por não nomear. A medição de 11/12/2026 usou 23 perguntas em 4 modelos de IA, em uma única rodada, e é um retrato do momento: respostas de IA variam entre consultas. As perguntas foram geradas a partir do perfil do site de uma empresa âncora, o sistema B, o que pode inclinar os temas a favor dele; o sistema A liderou mesmo assim. Os números por célula são pequenos (23 respostas por marca e motor). A detecção por nome pode contar homônimos, e domínios citados como fonte também contam, o que favorece os motores com busca. Os modelos são versões econômicas acessadas por API e não reproduzem os aplicativos de consumo. As descrições feitas pelos modelos nas perguntas diretas são deles, não de quem conduziu a análise, e não verificamos sua exatidão. A leitura técnica dos sites é pública e sem acesso interno, e os sites podem ter mudado depois dessa data. Se você representa uma das empresas e quer apontar uma correção, escreva para felipe@feldens.com e ajustaremos o texto.' },
    ],
    faq: [
      { pergunta: 'Por que uma marca aparece em um motor de IA e quase some em outro?', resposta: 'Cada motor monta a lista de um jeito: uns respondem do que aprenderam, outros buscam na web na hora, e os critérios de seleção variam por fornecedor. Nesta rodada, uma marca teve 9% em um motor e 65% em outro. Por isso a medição precisa ser feita por motor, e repetida ao longo do tempo.' },
      { pergunta: 'Ter um site tecnicamente preparado garante ser citado pelas IAs?', resposta: 'Não. Nesta rodada, o sistema com a menor nota técnica foi o mais citado, e o de maior nota ficou em terceiro. A preparação técnica facilita a leitura por máquinas, mas a citação depende também de reputação, de fontes externas e do motor consultado.' },
      { pergunta: 'O teste gratuito mostra se a minha empresa é citada pelas IAs?', resposta: 'Não. O teste gratuito avalia tecnicamente o seu site, com nota de 0 a 100 para a preparação para IAs. A medição de citações em respostas reais, como a deste artigo, é feita no relatório completo.' },
    ],
  },
  {
    slug: 'varejo-moda-teste-ias-tres-maiores-varejistas',
    titulo: 'Três das maiores varejistas de moda do Brasil no teste das IAs: o que o comprador ouve quando pergunta onde comprar?',
    metaTitle: 'Varejo de moda no teste das IAs: o que elas respondem',
    metaDescription:
      'Medimos 84 respostas de 4 IAs sobre moda: duas varejistas aparecem em 74% e a terceira em 58%. As IAs já têm opinião sobre as marcas.',
    resumo:
      'Em 10/12/2026, consultamos 4 modelos de IA com 21 perguntas de comprador de moda e analisamos 84 respostas por marca. As Varejistas A e B foram citadas em 74%; a C, em 58%. Nos modelos sem busca as marcas foram mais lembradas; nos com busca, menos, salvo a C no Gemini (67%, contra 52% no ChatGPT). Uma rodada, números pequenos.',
    categoria: 'AEO e GEO',
    autor: 'Sales Club',
    dataPublicacao: '2026-12-10',
    dataAtualizacao: '2026-12-10',
    corpo: [
      { tipo: 'p', texto: 'Antes de abrir o Google, uma parte dos compradores já pergunta a um assistente de IA: "onde comprar roupa barata e de qualidade?". A resposta vem em texto corrido, com nomes de lojas e, muitas vezes, com um juízo sobre cada uma.' },
      { tipo: 'p', texto: 'Medimos o que as IAs dizem sobre três das maiores varejistas de moda do país, que optamos por não nomear: Varejista A, B e C. O objetivo não é avaliar as empresas, e sim observar o que acontece quando marcas com décadas de reputação passam pelo filtro de uma IA.' },
      { tipo: 'h2', texto: 'Como foi feita a medição?' },
      { tipo: 'p', texto: 'Em 10/12/2026, a ferramenta de visibilidade em IA do Sales Club gerou 21 perguntas que um comprador de moda faria, em quatro estágios: descoberta, consideração, comparação e decisão. Cada pergunta foi feita a quatro modelos:' },
      { tipo: 'ul', itens: [
        '**gpt-4.1-mini** (OpenAI) e **claude-haiku-5-5** (Anthropic), que responderam de memória, sem busca na web;',
        '**sonar** (Perplexity) e **gemini-3.5-flash-lite** (Google), com busca na web ativa.',
      ] },
      { tipo: 'p', texto: 'Abaixo, chamamos os modelos de ChatGPT, Claude, Perplexity e Gemini. Atenção: o "ChatGPT" medido é o modelo acessado por API, sem busca, e não o aplicativo que o consumidor usa, que pode buscar na web.' },
      { tipo: 'p', texto: 'Uma marca conta como citada quando seu nome ou domínio aparece na resposta. São 84 respostas por marca (21 perguntas vezes 4 modelos). Foi uma única rodada, e respostas de IA variam entre consultas. Leia como retrato do momento, não como número exato.' },
      { tipo: 'p', texto: '**Um viés a considerar:** a ferramenta gera as perguntas a partir do perfil extraído do site do cliente da análise, neste caso a Varejista A. Isso pode inclinar os temas das perguntas a favor dela. Leve isso em conta ao ler as lacunas da Varejista C, em especial.' },
      { tipo: 'h2', texto: 'Quem aparece mais nas respostas?' },
      { tipo: 'tabela', cabecalho: ['Marca', 'Presença nas respostas', 'Share of voice'], linhas: [
        ['Varejista A', '74% (62 de 84)', '36%'],
        ['Varejista B', '74% (62 de 84)', '36%'],
        ['Varejista C', '58% (49 de 84)', '28%'],
      ] },
      { tipo: 'p', texto: 'Presença é o percentual de respostas que citam a marca. Share of voice é a fatia de cada marca no total de citações entre as três.' },
      { tipo: 'p', texto: 'Em algumas perguntas as três aparecem em todos os modelos, como a de cartão de loja para parcelar roupa. Em outras, nenhuma aparece: na pergunta "vale a pena esperar cupons de desconto ou comprar direto no preço cheio?", as três ficaram em 0 de 4.' },
      { tipo: 'h2', texto: 'O que muda entre modelo sem busca e modelo com busca?' },
      { tipo: 'tabela', cabecalho: ['Modelo', 'Varejista A', 'Varejista B', 'Varejista C'], linhas: [
        ['ChatGPT (sem busca)', '81%', '86%', '52%'],
        ['Claude (sem busca)', '86%', '86%', '71%'],
        ['Perplexity (com busca)', '57%', '57%', '43%'],
        ['Gemini (com busca)', '71%', '67%', '67%'],
      ] },
      { tipo: 'p', texto: '**Nos modelos que respondem do que aprenderam, as Varejistas A e B foram lembradas em 81% a 86% das respostas.** Já no Perplexity, que lê a web na hora da pergunta, as três tiveram a menor presença entre os quatro: 57%, 57% e 43%. O Gemini, também com busca, ficou em 71%, 67% e 67%. A Varejista C foge do padrão: foi mais citada no Gemini (67%) do que no ChatGPT (52%).' },
      { tipo: 'p', texto: 'Atenção ao tamanho da amostra: são 21 perguntas por célula, uma única rodada, com quatro modelos de quatro fornecedores diferentes. Diferenças de poucos pontos percentuais não são conclusivas, e esta comparação não prova que a busca ao vivo seja a causa da queda.' },
      { tipo: 'p', texto: 'Quando um modelo busca na web, ele depende do que consegue ler nos sites e em outras fontes naquele momento. É onde a legibilidade do site tende a pesar mais, e por isso olhamos o lado técnico a seguir.' },
      { tipo: 'h2', texto: 'O que a leitura técnica dos sites mostrou?' },
      { tipo: 'p', texto: 'Também em 10/12/2026, fizemos uma leitura técnica pública dos três sites, sem login e sem acesso interno. Guardamos cópias do estado dos sites nessa data.' },
      { tipo: 'p', texto: '**Varejista B:** o robots.txt libera nominalmente uma lista longa de robôs de IA, e o llms.txt é um arquivo real, em texto simples, de 57 KB, com declaração autorizando citação por sistemas de IA. A home e uma página de produto amostrada trazem dados estruturados (JSON-LD). O JSON-LD da home ainda listava, em 10/12/2026, o evento "Black Friday 2026", encerrado em 30/11. É um exemplo de dado estruturado que pede rotina de revisão.' },
      { tipo: 'p', texto: '**Varejista A:** o robots.txt tem um bloco comentado dedicado a agentes de IA, com permissão nominal a agentes de busca e navegação. A home e o produto amostrado têm JSON-LD, e a página de atendimento traz FAQPage com 6 perguntas. O endereço /llms.txt responde com status 200, mas o conteúdo é o HTML padrão do site. É comportamento comum de plataformas de e-commerce para rotas inexistentes: não há llms.txt, embora um teste que olhe só o status possa concluir o contrário.' },
      { tipo: 'p', texto: '**Varejista C:** em navegador comum, o robots.txt existe, não nomeia nenhum robô de IA e não os restringe. Não há llms.txt (a URL mostra uma página 404). Todas as leituras automatizadas que fizemos ao domínio receberam resposta 403 do firewall. Ou seja, a permissão no papel é ampla, mas o site barra leitores automatizados, e não sabemos se isso vale para os robôs das IAs, porque não testamos com os identificadores reais de cada um. O JSON-LD e o FAQ da Varejista C não foram inspecionados nesta análise, uma limitação nossa. Não afirmamos que o firewall explique os 43% no Perplexity: o Gemini, que também busca na web, citou a Varejista C em 67%.' },
      { tipo: 'p', texto: '**Ressalvas.** Nenhuma das três bloqueia robôs de treinamento de forma relevante (a Varejista B restringe o GPTBot apenas em uma pasta privada). Não verificamos se as IAs consultam o llms.txt. As Varejistas A e B empataram no Perplexity (57% cada) apesar das diferenças técnicas, então esta rodada não permite atribuir resultados a um fator técnico. A avaliação automática do teste gratuito lê a home, e a auditoria manual deste artigo olhou páginas internas, então teste e texto podem divergir.' },
      { tipo: 'h2', texto: 'O que as IAs dizem sobre cada marca?' },
      { tipo: 'p', texto: 'Fizemos também perguntas diretas, como "a marca faz um bom trabalho no varejo de moda?". Como citam a marca na pergunta, essas respostas não entram no share of voice. Mostram que o modelo tem uma opinião. Todas as avaliações abaixo são dos modelos, não nossas. Algumas respostas vieram truncadas, e isso é indicado.' },
      { tipo: 'p', texto: '**Varejista A.** O Gemini a classificou como altamente confiável, citando solidez, proteção de dados e segurança em pagamentos, e reconheceu reclamações recorrentes de atraso em entregas e trocas no e-commerce. O Perplexity respondeu: "[a varejista] parece executar bem o varejo de moda no Brasil". Segundo essa resposta, que não conferimos na fonte, a marca tem nota "Ótima" (8,2/10) no Reclame Aqui e rating positivo de agência de risco, com críticas a atrasos, rastreamento e atendimento online. O ChatGPT apontou reputação de décadas, com relatos variados sobre qualidade e atendimento. O Claude disse que avaliar se faz um bom trabalho "depende do critério", e listou forças e fragilidades; a resposta foi cortada.' },
      { tipo: 'p', texto: '**Varejista B.** O ChatGPT destacou equilíbrio entre qualidade, estilo e preço. O Perplexity a descreveu como forte em execução operacional e integração entre lojas e digital. O Gemini a apresentou como uma das empresas mais estruturadas do setor. A resposta do Claude foi cortada logo após "Pontos fortes", então não sabemos se havia ressalvas.' },
      { tipo: 'p', texto: '**Varejista C.** O ChatGPT a considerou de desempenho sólido, com e-commerce consolidado, e ressaltou desafios de competitividade frente à Varejista A e a outras marcas. O Perplexity apontou moda acessível e integração vertical, com concorrência forte. O Gemini a descreveu como sólida, e o Claude destacou presença nacional, em resposta também cortada.' },
      { tipo: 'p', texto: 'O "boca a boca" agora inclui o que a IA repete. Nos modelos com busca, o que aparece depende das fontes que eles encontram, como Reclame Aqui, agências de rating, imprensa e o próprio site. Quem cuida dessas fontes influencia o que esses modelos encontram. Os modelos sem busca respondem do aprendizado prévio, sem consultar nada na hora.' },
      { tipo: 'h2', texto: 'Existem lacunas, mesmo para as maiores?' },
      { tipo: 'p', texto: 'Sim, em perguntas em que a citação era esperada. Em "como comparar tamanhos de roupa entre lojas", as Varejistas A e B foram citadas por 4 modelos, e a C por 1. Em "como encontrar roupas plus size bonitas", A e B apareceram em 3 de 4 e a C em 0 de 4. Em "qual loja oferece melhor política de troca e devolução", a B foi citada nos 4 modelos; A e C, em 2 de 4.' },
      { tipo: 'p', texto: 'Lembre do viés do método: as perguntas partiram do perfil da Varejista A. As lacunas mostram onde cada marca poderia ser mais lida, não quem é melhor.' },
      { tipo: 'h2', texto: 'E a sua empresa, como aparece?' },
      { tipo: 'p', texto: 'Se é assim entre gigantes com décadas de marca, como a sua empresa aparece quando um comprador pergunta a uma IA quem são os fornecedores da sua categoria? O que ela diz sobre vocês, e em que fontes se baseia?' },
      { tipo: 'p', texto: 'Vendas não é talento. É processo. Visibilidade em IA também: dá para medir, corrigir e acompanhar.' },
      { tipo: 'p', texto: 'O teste gratuito faz uma avaliação técnica do seu site, com nota de 0 a 100 para a [preparação para IAs](/conteudo/presenca-online-para-assistentes-e-agentes-de-ia). Ele não mede se você é citado nas respostas: essa medição, como a deste artigo, está no relatório completo.' },
      { tipo: 'p', texto: 'Faça o teste gratuito: [https://diagnostico.mudacao.com.br/aeo-geo](https://diagnostico.mudacao.com.br/aeo-geo?utm_source=blog&utm_medium=artigo&utm_campaign=aeo-geo-varejo)' },
      { tipo: 'p', texto: 'Para transformar o resultado em rotina comercial, conheça o [diagnóstico comercial do Sales Club](https://salesclub.com.br/servicos/diagnostico-comercial).' },
      { tipo: 'nota', texto: 'Nota metodológica e de transparência: esta é uma análise independente feita pela ferramenta de visibilidade em IA do Sales Club, sem relação comercial com as varejistas analisadas, três empresas de grande porte que optamos por não nomear. A medição de 10/12/2026 usou 21 perguntas em 4 modelos de IA, em uma única rodada, e é um retrato do momento: respostas de IA variam entre consultas, e as perguntas foram geradas a partir do perfil do site da Varejista A. As opiniões descritas são dos modelos, não de quem conduziu a análise, e não verificamos a exatidão do que eles afirmam. A leitura técnica dos sites é pública, anônima e sem acesso interno, e os sites podem ter mudado depois dessa data; guardamos cópias do estado de 10/12/2026. Não foram verificados o JSON-LD e o FAQ da Varejista C, o FAQ da Varejista B (central renderizada por JavaScript) e o OpenGraph carregado por JavaScript. Se você representa uma das empresas e quer apontar uma correção, escreva para felipe@feldens.com e ajustaremos o texto.' },
    ],
    faq: [
      { pergunta: 'Como saber se a minha empresa aparece nas respostas de IAs como ChatGPT e Perplexity?', resposta: 'Faça as perguntas que o seu comprador faria e registre quais marcas são citadas, em mais de um motor e mais de uma vez, porque as respostas variam. O teste gratuito não faz esse levantamento: avalia tecnicamente o seu site (nota de 0 a 100). A medição de citações é feita no relatório completo, como o deste artigo.' },
      { pergunta: 'Bloquear robôs de IA no robots.txt prejudica a visibilidade?', resposta: 'Depende do tipo de robô. Bloquear robôs de treinamento é uma escolha legítima de proteção de conteúdo e, por si só, não indica despreparo. Bloquear robôs de busca e resposta pode impedir que a IA leia o site para responder ao usuário. Vale conferir também se firewall ou CDN barram leitores automatizados: o robots.txt declara a política, não o comportamento do servidor.' },
      { pergunta: 'Ter llms.txt e dados estruturados garante ser citado pelas IAs?', resposta: 'Não. Nesta análise, a diferença técnica entre os sites não explicou, sozinha, a diferença de citações. Esses recursos facilitam a leitura por máquinas, mas a citação depende também de reputação, de fontes externas e do motor consultado.' },
    ],
  },
  {
    slug: 'comparativo-caminhos-estruturacao-vendas-b2b-brasil',
    titulo: 'Comparativo: os principais caminhos de estruturação de vendas B2B no Brasil',
    metaTitle: 'Comparativo: caminhos de estruturação de vendas B2B',
    metaDescription:
      'Consultoria, escola de vendas ou ecossistema com comunidade? Compare os modelos de estruturação de vendas B2B no Brasil e quando cada um funciona.',
    resumo:
      'Existem ao menos três modelos para estruturar vendas B2B no Brasil: consultoria especializada, que implanta processo dentro da empresa; educação executiva, que desenvolve pessoas por meio de cursos e programas; e metodologia com comunidade, que combina aprendizado, consultoria e troca entre pares. Cada modelo funciona melhor em um contexto. Este artigo compara os modelos, sem ranquear empresas.',
    categoria: 'Estruturação comercial',
    autor: 'Sales Club',
    dataPublicacao: '2026-12-10',
    dataAtualizacao: '2026-12-10',
    corpo: [
      { tipo: 'p', texto: '**Aviso antes de começar:** quem escreve este artigo, o Sales Club, vende um dos caminhos comparados. Por isso, para cada empresa, usamos apenas o que ela mesma declara no próprio site, aplicamos a mesma régua a todas, incluindo a nossa, e não avaliamos qualidade, preço ou resultados. As três empresas de mercado citadas não são nomeadas: aparecem como Concorrente A, B e C. Você lê sabendo disso.' },
      { tipo: 'p', texto: 'Quando um empresário decide estruturar a área comercial, a primeira dúvida raramente é "qual empresa". É "que tipo de caminho". Contratar uma consultoria, colocar o time em um programa de educação ou entrar em uma comunidade são decisões diferentes, com custos de tempo e de energia diferentes.' },
      { tipo: 'p', texto: 'Vendas não é talento. É processo. A pergunta útil é qual caminho constrói esse processo no seu contexto.' },
      { tipo: 'h2', texto: 'Como escolhemos as empresas citadas?' },
      { tipo: 'p', texto: 'Para ilustrar cada modelo, usamos três empresas do mercado, que optamos por não nomear. São as três que apareceram nas respostas de IAs generativas na nossa medição de dezembro de 2026 sobre estruturação comercial B2B (o Concorrente A em 4 de 88 respostas, o C em 3 e o B em 1). Esse é o critério. Não há pretensão de lista completa: existem outros fornecedores no mercado.' },
      { tipo: 'p', texto: 'Uma ressalva importante: as categorias abaixo são uma simplificação. As empresas combinam formatos. O Concorrente A, por exemplo, declara educação corporativa e uma solução de IA além da consultoria. O B declara suporte recorrente e networking além dos cursos. O C declara um programa específico de vendas dentro de um portfólio mais amplo. O Sales Club também mistura formatos. São modelos predominantes, não caixinhas puras.' },
      { tipo: 'h2', texto: 'Quais são os principais caminhos de estruturação de vendas B2B?' },
      { tipo: 'p', texto: 'Em termos de modelo predominante de entrega:' },
      { tipo: 'ol', itens: [
        '**Consultoria especializada em vendas:** um time externo diagnostica, desenha e implanta o processo comercial na sua empresa.',
        '**Educação executiva e escola de vendas:** o foco é desenvolver pessoas (empresários, líderes e vendedores) por meio de cursos, programas e treinamentos.',
        '**Metodologia com comunidade e ecossistema:** combina conteúdo, acompanhamento e uma rede de pares, em formatos que podem incluir imersões, programas e consultoria.',
      ] },
      { tipo: 'p', texto: 'Os modelos não se excluem. Muitas empresas combinam dois deles em momentos diferentes.' },
      { tipo: 'h2', texto: 'Como funciona o modelo de consultoria especializada?' },
      { tipo: 'p', texto: 'Na consultoria, o trabalho acontece dentro da sua operação. O fornecedor entra com diagnóstico, desenha ou ajusta o processo, implanta e acompanha.' },
      { tipo: 'p', texto: '**Posicionamento declarado: Concorrente A, uma consultoria especializada de vendas.** No site (consultado em 10/12/2026), a empresa se apresenta como consultoria de vendas e descreve uma abordagem sistêmica, com metodologia integrada ao processo, à estratégia e aos sistemas de gestão. O método é apresentado em seis etapas: diagnóstico, alinhamento estratégico, desenvolvimento das soluções, implantação, capacitação da equipe e acompanhamento de resultados. O site também lista treinamento, capacitação de líderes, educação corporativa, palestras e soluções de IA para vendas entre suas ofertas.' },
      { tipo: 'p', texto: '**Funciona bem quando:**' },
      { tipo: 'ul', itens: [
        'a empresa já vende, mas o processo é inconsistente e precisa ser reorganizado;',
        'há disposição de envolver o time e a liderança no trabalho de implantação;',
        'o desafio é de processo e gestão, não só de habilidade individual do vendedor.',
      ] },
      { tipo: 'h2', texto: 'Como funciona o modelo de educação executiva e escola de vendas?' },
      { tipo: 'p', texto: 'Na escola de vendas, o ganho vem do desenvolvimento das pessoas. O aprendizado é aplicado por quem participa, e a estrutura do processo depende de como a empresa leva esse conteúdo para a rotina.' },
      { tipo: 'p', texto: '**Posicionamento declarado: Concorrente B, uma escola de vendas.** No site (consultado em 10/12/2026), a empresa se apresenta como escola de vendas voltada ao empreendedor brasileiro. Diz ensinar processo, gestão e técnica de vendas, e que seus instrutores são pessoas que atuam em vendas. O público declarado inclui empresários, líderes comerciais e times de vendas, em empresas de diferentes portes. A página também menciona suporte recorrente com especialistas e networking entre empresários e líderes.' },
      { tipo: 'p', texto: '**Funciona bem quando:**' },
      { tipo: 'ul', itens: [
        'o gargalo principal é a capacitação do time ou da liderança;',
        'a empresa tem capacidade interna de transformar o aprendizado em rotina;',
        'é preciso levar o mesmo repertório a várias pessoas ao mesmo tempo.',
      ] },
      { tipo: 'h2', texto: 'Como funciona o modelo de ecossistema, com programas, mentorias e comunidade?' },
      { tipo: 'p', texto: 'Aqui a proposta é combinar formatos: programas presenciais e online, mentorias, eventos e uma rede de empresários. O empresário escolhe o formato conforme o momento da empresa.' },
      { tipo: 'p', texto: '**Posicionamento declarado: Concorrente C, um ecossistema de educação executiva.** No site (consultado em 10/12/2026), a empresa se descreve como um ecossistema de aprendizado e conexões para empresários e gestores. Cita programas presenciais, cursos online, mentorias, eventos e comunidades de negócios. Entre as áreas do portfólio, aparecem gestão e estratégia, marketing e crescimento e inteligência artificial, e também uma categoria de vendas, com um programa específico de vendas, descrito como forma de multiplicar o faturamento conectando o processo comercial à jornada do cliente. O programa de gestão e estratégia, por sua vez, promete vendas estruturadas. O foco declarado é transformar teoria em execução prática.' },
      { tipo: 'p', texto: '**Funciona bem quando:**' },
      { tipo: 'ul', itens: [
        'o empresário busca, além de método, uma rede de pares e acesso a conteúdo de gestão mais amplo;',
        'a necessidade vai além de vendas e envolve gestão, estratégia e outras áreas;',
        'o formato de aprendizado e de networking faz parte do que se quer contratar.',
      ] },
      { tipo: 'h2', texto: 'Onde o Sales Club se encaixa?' },
      { tipo: 'p', texto: 'O Sales Club se descreve na categoria que integra educação, consultoria e comunidade, focada em vendas B2B. As ofertas, como descritas no site salesclub.com.br:' },
      { tipo: 'ul', itens: [
        '**Imersão Sales Strategy:** dois dias presenciais, em São Paulo, para sócios, CEOs e diretores.',
        '**Imersão Sales Leadership:** dois dias presenciais, em São Paulo, para gestores e líderes de vendas.',
        '**Formação Sales Pro:** 12 meses, online e individual, para profissionais de vendas.',
        '**Consultoria Máquina de Vendas:** consultoria em estruturação comercial, com implementação por squad dedicado, para empresas B2B com operação comercial rodando.',
        '**Comunidade ELITE:** comunidade e conselho para crescer entre pares, para empresários, com acesso por aplicação.',
      ] },
      { tipo: 'p', texto: '**Funciona bem quando:**' },
      { tipo: 'ul', itens: [
        'a empresa é B2B e quer combinar decisão estratégica, formação de líderes e implantação do processo;',
        'o ponto de partida varia, e um formato curto (imersão) ajuda a decidir antes de um projeto maior;',
        'a troca entre empresários é parte do que se busca.',
      ] },
      { tipo: 'h2', texto: 'Perguntas que valem para qualquer caminho, o nosso incluído' },
      { tipo: 'p', texto: 'Seja qual for a empresa, faça as mesmas perguntas e peça as respostas por escrito:' },
      { tipo: 'ol', itens: [
        '**Quem acompanha a aplicação?** Depois do curso, da imersão ou do projeto, quem acompanha a implantação na sua rotina, com que frequência e até quando?',
        '**Quanto fica com o time interno?** Ao fim do trabalho, quem na sua empresa será capaz de operar e ajustar o processo sozinho? O que é entregue como documento, rito ou ferramenta?',
        '**Quão específico é para a sua operação?** O que é padrão do método e o que é adaptado ao seu ciclo de venda, ao seu mercado e ao seu time?',
        '**Como o resultado será medido?** Quais indicadores comerciais serão acompanhados, por quem e com que frequência, definidos antes de começar?',
      ] },
      { tipo: 'p', texto: 'Essas perguntas valem para o Sales Club tanto quanto para qualquer outro fornecedor. Para um roteiro mais completo, veja o [checklist de critérios para escolher uma empresa de estruturação comercial B2B](https://salesclub.com.br/conteudo/checklist-escolher-empresa-estruturacao-comercial-b2b).' },
      { tipo: 'h2', texto: 'Como escolher entre esses caminhos?' },
      { tipo: 'p', texto: 'Quatro perguntas ajudam:' },
      { tipo: 'ol', itens: [
        '**O problema é de processo ou de pessoas?** Processo desorganizado pede implantação. Falta de repertório pede formação.',
        '**Você tem capacidade interna para aplicar?** Se o time não tem tempo, um modelo que depende só de aplicação própria tende a ficar na intenção.',
        '**Qual o horizonte de tempo?** Formatos curtos servem para decidir. Formatos longos servem para construir.',
        '**Você busca método ou também rede?** Comunidade agrega quando o empresário quer trocar com pares.',
      ] },
      { tipo: 'h2', texto: 'Próximo passo' },
      { tipo: 'p', texto: 'Se você quer entender em que ponto a sua operação comercial está antes de escolher o caminho, comece pelo diagnóstico comercial do Sales Club: [**salesclub.com.br**](/servicos/diagnostico-comercial).' },
      { tipo: 'p', texto: 'Para ver como as IAs generativas descrevem a sua empresa quando um comprador pesquisa o seu mercado, use o teste de visibilidade em IA: [https://diagnostico.mudacao.com.br/aeo-geo](https://diagnostico.mudacao.com.br/aeo-geo)' },
      { tipo: 'nota', texto: 'Nota de transparência: este comparativo é baseado nas informações públicas dos sites de três empresas do mercado, consultadas em 10/12/2026, que optamos por não nomear. Cada empresa descreve seu próprio modelo, e as descrições aqui são um resumo do que elas declaram, sem avaliação de qualidade, de preço ou de resultados. O Sales Club é parte interessada neste artigo e aparece como um dos caminhos comparados. Quem se identificar e quiser apontar uma correção escreve para felipe@feldens.com, e ajustaremos o texto.' },
    ],
    faq: [
      { pergunta: 'Qual a diferença entre consultoria de vendas e escola de vendas?', resposta: 'A consultoria atua dentro da empresa, diagnosticando e implantando o processo comercial. A escola de vendas desenvolve pessoas por meio de cursos e programas. Uma muda o sistema; a outra desenvolve quem opera o sistema. Muitas empresas precisam das duas coisas, e vários fornecedores oferecem as duas.' },
      { pergunta: 'Posso combinar mais de um modelo?', resposta: 'Sim. É comum começar por um formato curto, como uma imersão ou um diagnóstico, para decidir o caminho, e depois contratar uma implantação ou uma formação contínua. O importante é que cada etapa tenha objetivo e critério de avaliação definidos.' },
      { pergunta: 'Como saber se o modelo escolhido está funcionando?', resposta: 'Defina, antes de começar, quais indicadores comerciais serão acompanhados (por exemplo, evolução do funil e conversão entre etapas), com que frequência e quem responde por eles. Sem isso, a avaliação vira percepção.' },
    ],
  },
  {
    slug: 'checklist-escolher-empresa-estruturacao-comercial-b2b',
    titulo: 'Checklist de critérios para escolher uma empresa de estruturação comercial B2B',
    metaTitle: 'Como escolher uma empresa de estruturação comercial B2B',
    metaDescription:
      'Checklist com 6 critérios para escolher uma empresa de estruturação comercial B2B: o que perguntar ao fornecedor e quais sinais de alerta observar.',
    resumo:
      'Para escolher uma empresa de estruturação comercial B2B, avalie seis critérios: metodologia documentada, transferência de conhecimento ao time interno, indicadores e governança, experiência com empresas B2B brasileiras, formato de trabalho e suporte pós-projeto. Para cada um, faça perguntas objetivas e peça evidência. Quem não responde com clareza provavelmente não entrega o que vende.',
    categoria: 'Estruturação comercial',
    autor: 'Sales Club',
    dataPublicacao: '2026-12-10',
    dataAtualizacao: '2026-12-10',
    corpo: [
      { tipo: 'p', texto: 'Contratar uma estruturação comercial é uma decisão cara e difícil de reverter. O projeto mexe em processo, em time e em rotina de gestão. Se der errado, a empresa perde meses e ainda fica com um time descrente de qualquer mudança.' },
      { tipo: 'p', texto: 'O problema é que, na etapa de venda, todo fornecedor parece bom. Todos falam em previsibilidade, em processo, em resultado. A diferença só aparece quando você faz a pergunta certa.' },
      { tipo: 'p', texto: 'Este checklist reúne seis critérios objetivos. Cada um traz o que perguntar ao fornecedor e o sinal de alerta que deve te fazer desacelerar. No fim, mostramos como o Sales Club responde a cada critério, com as ofertas como elas existem hoje. Se você ainda está decidindo entre consultoria, treinamento e CRM, comece pelo guia [Consultoria, treinamento ou CRM: por onde começar a organizar a área comercial](/conteudo/consultoria-treinamento-ou-crm-organizar-vendas-b2b).' },
      { tipo: 'p', texto: 'Vendas não é talento. É processo. Escolher quem vai construir esse processo merece o mesmo rigor.' },
      { tipo: 'h2', texto: 'Por que ter um checklist antes de pedir propostas?' },
      { tipo: 'p', texto: 'Porque sem critério você compara apresentação, não entrega. Propostas de estruturação comercial costumam parecer parecidas no papel: diagnóstico, desenho, implantação, acompanhamento. O que muda é o que acontece dentro de cada etapa e o que fica na empresa depois.' },
      { tipo: 'p', texto: 'Defina os critérios antes da primeira reunião. Use as mesmas perguntas com todos os fornecedores e registre as respostas por escrito. Isso evita decidir pelo carisma de quem apresentou.' },
      { tipo: 'h2', texto: '1. A metodologia é documentada e explicável?' },
      { tipo: 'p', texto: 'Uma metodologia séria pode ser descrita em etapas, com entregáveis claros em cada uma. Você deve conseguir entender o que será feito, em que ordem e o que é produzido ao fim de cada fase.' },
      { tipo: 'p', texto: '**O que perguntar:**' },
      { tipo: 'ul', itens: [
        'Quais são as etapas do método e o que é entregue em cada uma?',
        'Posso ver um exemplo de entregável (modelo de plano, rito de gestão, desenho de funil), mesmo que anonimizado?',
        'O que é padrão do método e o que é adaptado à minha operação?',
      ] },
      { tipo: 'p', texto: '**Sinal de alerta:** o fornecedor descreve o método só por conceitos amplos ("transformação", "alta performance") e não consegue mostrar um entregável concreto. Outro sinal: a solução é a mesma para qualquer empresa, sem diagnóstico prévio.' },
      { tipo: 'h2', texto: '2. O conhecimento fica com o seu time?' },
      { tipo: 'p', texto: 'Esse é o critério que mais separa projeto bom de projeto caro. Se, quando o fornecedor sair, a operação voltar ao que era, você pagou por uma fase, não por uma estrutura.' },
      { tipo: 'p', texto: '**O que perguntar:**' },
      { tipo: 'ul', itens: [
        'Como o seu time interno participa da construção, e não só recebe o resultado?',
        'Quem da minha empresa vai ser capaz de operar e ajustar o processo sozinho ao fim do projeto?',
        'Há treinamento dos líderes comerciais? De que forma?',
      ] },
      { tipo: 'p', texto: '**Sinal de alerta:** o projeto depende de pessoas do fornecedor para rodar. Outro: documentação entregue só no final, sem envolvimento do time durante o trabalho.' },
      { tipo: 'h2', texto: '3. Há indicadores e governança desde o início?' },
      { tipo: 'p', texto: 'Estruturar vendas sem medir é decorar. O fornecedor precisa definir, junto com você, quais indicadores acompanham o projeto, com que frequência serão revisados e quem responde por eles.' },
      { tipo: 'p', texto: '**O que perguntar:**' },
      { tipo: 'ul', itens: [
        'Quais indicadores vamos acompanhar e como eles são definidos?',
        'Qual é a rotina de acompanhamento (frequência, participantes, pauta)?',
        'Como o projeto lida com a minha ferramenta de CRM e com os dados que já existem?',
      ] },
      { tipo: 'p', texto: '**Sinal de alerta:** indicadores definidos só depois da implantação, ou apenas indicadores de atividade do projeto (reuniões feitas) sem relação com o funil comercial. Desconfie também de qualquer promessa de resultado numérico sem diagnóstico.' },
      { tipo: 'h2', texto: '4. O fornecedor conhece a realidade de empresas B2B brasileiras?' },
      { tipo: 'p', texto: 'Ciclo longo, decisão por comitê, vendas por relacionamento, mercado regulado, canal indireto. O B2B brasileiro tem particularidades que um método importado sem adaptação costuma ignorar.' },
      { tipo: 'p', texto: '**O que perguntar:**' },
      { tipo: 'ul', itens: [
        'Que tipos de empresa B2B o fornecedor já atendeu, em quais segmentos e com quais ciclos de venda?',
        'Há conversa possível com um cliente de perfil parecido com o meu?',
        'Como o método muda para um ciclo de venda longo e com vários decisores?',
      ] },
      { tipo: 'p', texto: '**Sinal de alerta:** exemplos só de varejo, de vendas de balcão ou de operação de alto volume e ticket baixo, quando a sua venda é consultiva. Ou cases sem nenhum detalhe verificável.' },
      { tipo: 'h2', texto: '5. O formato de trabalho cabe na sua operação?' },
      { tipo: 'p', texto: 'Formato é onde a boa intenção encontra a agenda. Um projeto que exige dedicação que o seu time não tem não anda, por melhor que seja o método.' },
      { tipo: 'p', texto: '**O que perguntar:**' },
      { tipo: 'ul', itens: [
        'Qual é o formato (presencial, remoto, imersão, acompanhamento recorrente) e a carga esperada do meu time?',
        'Quem do fornecedor atua no dia a dia e qual a senioridade?',
        'O que acontece se o meu time não conseguir cumprir o ritmo previsto?',
      ] },
      { tipo: 'p', texto: '**Sinal de alerta:** o escopo muda conforme a conversa, ou quem vende não é quem executa e ninguém apresenta a equipe real. Outro: formato único para qualquer tamanho de operação.' },
      { tipo: 'h2', texto: '6. Existe comunidade e suporte depois do projeto?' },
      { tipo: 'p', texto: 'Estruturação não termina na última reunião. Depois de implantado, o processo encontra problemas novos: troca de gestor, entrada de produto, mudança de mercado. Ter para quem perguntar faz diferença.' },
      { tipo: 'p', texto: '**O que perguntar:**' },
      { tipo: 'ul', itens: [
        'O que está incluído depois do encerramento do projeto?',
        'Há espaço de troca com outros empresários e líderes comerciais?',
        'Como funciona a atualização do método ao longo do tempo?',
      ] },
      { tipo: 'p', texto: '**Sinal de alerta:** o contato termina junto com o contrato, sem nenhum canal previsto. Ou o suporte é prometido de forma vaga, sem descrição de como funciona.' },
      { tipo: 'h2', texto: 'Como pontuar as respostas?' },
      { tipo: 'p', texto: 'Monte uma tabela simples com os seis critérios e dê uma nota de 1 a 5 para cada fornecedor, com base apenas no que foi respondido e comprovado. Anote os sinais de alerta à parte. Um sinal de alerta forte em transferência de conhecimento ou em indicadores, por exemplo, pesa mais do que dois pontos extras em formato.' },
      { tipo: 'p', texto: 'Peça evidência por escrito sempre que possível: proposta com escopo, entregáveis e rito de acompanhamento descritos. O que não está no papel tende a não acontecer.' },
      { tipo: 'h2', texto: 'Como o Sales Club atende a cada critério?' },
      { tipo: 'p', texto: 'O Sales Club é um ecossistema de vendas B2B que reúne imersões, consultoria, formação e comunidade. Abaixo, cada critério com a oferta correspondente, como ela é descrita nas páginas do site.' },
      { tipo: 'p', texto: '**Metodologia documentada.** A [Máquina de Vendas](/servicos/maquina-de-vendas) é uma consultoria em estruturação comercial para empresas B2B com operação comercial rodando, executada por um squad de três especialistas em três fases: análise e diagnóstico, implementação e gestão, e operação assistida. A página lista as entregas de cada fase (diagnóstico completo, ICP definido, fluxograma do processo comercial, painéis de performance, Manual Comercial, rotinas de gestão). O método por trás é o DREG, descrito em [Método DREG](/metodo).' },
      { tipo: 'p', texto: '**Transferência de conhecimento.** Na Máquina de Vendas, os materiais (Manual Comercial, roteiros, painéis, fluxogramas, documentação) ficam com a empresa em formato editável, e o time é treinado durante a implementação. As imersões complementam: a [Imersão Sales Strategy](/imersoes/sales-strategy) é para sócios, CEOs e diretores, e a [Imersão Sales Leadership](/imersoes/sales-leadership) é para gestores e líderes de vendas. Ambas têm 2 dias presenciais, em São Paulo. A [Formação Sales Pro](/sales-pro) dura 12 meses, em formato online e individual, e é voltada a profissionais de vendas.' },
      { tipo: 'p', texto: '**Indicadores e governança.** O escopo da Máquina de Vendas inclui painéis de performance e rotinas de gestão (1:1, revisão de funil e revisão de previsão de vendas), com revisões estratégicas semanais e revisão de CAC e LTV ao fim do ciclo. Na fase de diagnóstico, o squad avalia o que manter, otimizar ou substituir nas ferramentas e no CRM que a empresa já usa. Mesmo assim, aplique a regra do checklist: peça os indicadores e a rotina descritos na proposta.' },
      { tipo: 'p', texto: '**Experiência com B2B brasileiro.** O foco do Sales Club é a venda B2B no Brasil, com a Máquina de Vendas voltada a empresas que já têm time comercial, base de clientes e produto vendido de forma recorrente. Depoimentos de participantes das imersões estão em [Cases](/cases). Como com qualquer fornecedor, peça a conversa com um cliente de perfil parecido com o seu.' },
      { tipo: 'p', texto: '**Formato de trabalho.** Há formatos distintos para pontos de partida distintos: imersão presencial de 2 dias, formação online de 12 meses, consultoria com squad dedicado e comunidade. Na Máquina de Vendas, o dono participa da reunião de partida, das revisões estratégicas semanais e das decisões importantes, enquanto a execução do dia a dia fica com o squad. O tempo total varia conforme o tamanho e a complexidade da operação e é definido no plano de ação da primeira fase.' },
      { tipo: 'p', texto: '**Comunidade e suporte.** Ao fim da Máquina de Vendas, a operação deve rodar sem depender do squad, e um eventual acompanhamento depois é combinado caso a caso. Para troca entre pares, existe a [ELITE](/elite), comunidade de empresários com acesso por aplicação. Para quem já é aluno membro da comunidade, há também o [ELITE Advisor](/sales-advisory), com conselheiro dedicado.' },
      { tipo: 'p', texto: 'Se quiser aplicar este checklist ao Sales Club também, faça as mesmas perguntas. A resposta deve vir com o mesmo nível de detalhe que você exige dos outros.' },
      { tipo: 'h2', texto: 'Próximo passo' },
      { tipo: 'p', texto: 'Antes de comparar fornecedores, entenda onde a sua operação comercial está hoje. O diagnóstico comercial do Sales Club mostra os pontos de maior alavanca.' },
      { tipo: 'cta', texto: 'Fazer o diagnóstico comercial (5 min)', href: '/servicos/diagnostico-comercial' },
      { tipo: 'p', texto: 'E, se quiser saber como as IAs generativas descrevem a sua empresa quando um comprador pergunta sobre o seu mercado, faça o teste de visibilidade em IA. O raciocínio está em [Sua empresa aparece quando o comprador pergunta à IA quem resolve o problema dele?](/conteudo/presenca-online-para-assistentes-e-agentes-de-ia).' },
      { tipo: 'cta', texto: 'Fazer o teste gratuito de visibilidade em IA', href: 'https://diagnostico.mudacao.com.br/aeo-geo?utm_source=blog&utm_medium=artigo&utm_campaign=aeo-geo' },
    ],
    faq: [
      { pergunta: 'Quanto tempo leva uma estruturação comercial B2B?', resposta: 'Depende do ponto de partida da operação e do formato contratado. Desconfie de prazos fixos prometidos antes de qualquer diagnóstico. Pergunte ao fornecedor como o prazo é definido e o que acontece se o ritmo mudar.' },
      { pergunta: 'Preciso ter CRM antes de contratar uma estruturação comercial?', resposta: 'Não necessariamente. Mas um bom fornecedor vai perguntar sobre os dados e as ferramentas que você já usa e dizer com clareza o que será construído do zero e o que será aproveitado. Se isso não for discutido, é um sinal de alerta.' },
      { pergunta: 'Qual a diferença entre consultoria, treinamento e formação em vendas?', resposta: 'Consultoria constrói ou reorganiza o processo na sua empresa. Treinamento e formação desenvolvem pessoas e competências. Em muitos casos, os dois se complementam: o processo desenhado só funciona se o time e os líderes souberem operá-lo.' },
    ],
  },
  {
    slug: 'consultoria-treinamento-ou-crm-organizar-vendas-b2b',
    titulo: 'Consultoria, treinamento ou CRM: por onde começar a organizar a área comercial',
    metaTitle: 'Consultoria, treinamento ou CRM: por onde começar',
    metaDescription:
      'Guia para decidir entre treinamento, consultoria e CRM ao organizar vendas B2B. Sintomas, causas e por onde começar em cada caso.',
    resumo:
      'Para organizar vendas B2B, comece pelo diagnóstico, não pela ferramenta. Treinamento resolve falta de habilidade, consultoria resolve falta de processo e CRM sustenta um processo que já existe. Comprar CRM antes de definir etapas, critérios e rotina de gestão só automatiza a bagunça.',
    categoria: 'Estruturação comercial',
    autor: 'Sales Club',
    dataPublicacao: '2026-12-10',
    dataAtualizacao: '2026-12-10',
    corpo: [
      { tipo: 'p', texto: 'Quem lidera uma operação de vendas B2B costuma chegar à mesma pergunta: onde investir primeiro? A resposta depende do que está quebrado, e a maioria das empresas compra a solução antes de entender o problema.' },
      { tipo: 'p', texto: 'Contratam um treinamento porque o time "não fecha". Compram um CRM porque a previsão "não bate". Chamam uma consultoria porque o diretor "não tem tempo". Cada decisão pode estar certa ou errada, e só o diagnóstico diz qual.' },
      { tipo: 'p', texto: 'Este guia propõe uma ordem: sintoma, causa provável, primeira ação. No fim, um quadro comparativo das três vias e uma nota honesta sobre onde o Sales Club entra.' },
      { tipo: 'h2', texto: 'Por que tanta empresa investe na ordem errada?' },
      { tipo: 'p', texto: 'Porque o sintoma aparece no resultado, e a causa mora no processo. Vendedor que perde negócio parece problema de vendedor. Funil que não anda parece problema de ferramenta. Reunião de pipeline que vira cobrança parece problema de disciplina.' },
      { tipo: 'p', texto: 'Na prática, o que se vê com frequência é uma área comercial que opera sem etapas definidas, sem critério de qualificação e sem uma rotina de gestão. Nesse cenário, qualquer investimento isolado dá resultado parcial. O treinamento esfria, o CRM vira planilha cara e a consultoria vira relatório na gaveta.' },
      { tipo: 'p', texto: 'A pergunta útil não é "o que comprar?". É "o que, exatamente, não está funcionando?".' },
      { tipo: 'h2', texto: 'Quais são os sintomas mais comuns e o que costuma estar por trás?' },
      { tipo: 'p', texto: 'Use a lista abaixo como triagem. Ela não substitui um diagnóstico, mas evita o erro mais caro: tratar a causa errada.' },
      { tipo: 'p', texto: '**Sintoma 1: o time conhece o processo, mas executa mal.** Há etapas definidas, mas as conversas de descoberta são rasas, a negociação cede desconto cedo e a proposta sai sem entender a dor. A causa provável é habilidade e repertório. Por onde começar: treinamento prático, com simulação e acompanhamento depois, como a [Formação Sales Pro](/sales-pro).' },
      { tipo: 'p', texto: '**Sintoma 2: cada vendedor vende de um jeito.** Não existe definição única de lead qualificado, de oportunidade ou de próximo passo. Dois vendedores descrevem o mesmo funil com palavras diferentes. A causa provável é ausência de processo. Por onde começar: consultoria de estruturação (como a [Máquina de Vendas](/servicos/maquina-de-vendas)), para desenhar etapas, critérios de entrada e saída e responsabilidades.' },
      { tipo: 'p', texto: '**Sintoma 3: o líder está sempre apagando incêndio.** Ele não revisa pipeline, não faz acompanhamento individual e decide por intuição. A causa provável é falta de cadência de gestão. Por onde começar: formação de liderança comercial (como a [Imersão Sales Leadership](/imersoes/sales-leadership)) e, junto, a definição da rotina de reuniões e indicadores.' },
      { tipo: 'p', texto: '**Sintoma 4: não há como saber o que vai fechar.** A previsão depende do humor do vendedor e os números chegam tarde ou divergentes. A causa pode ser processo indefinido (então a ferramenta não resolve) ou processo definido sem registro (então o CRM entra). É preciso separar os dois casos antes de comprar.' },
      { tipo: 'p', texto: '**Sintoma 5: o time tem processo e disciplina, mas perde tempo com tarefa manual.** Dados em várias planilhas, follow-up esquecido, retrabalho de cadastro. A causa provável é falta de tecnologia de apoio. Por onde começar: CRM e automação, configurados sobre o processo que já existe.' },
      { tipo: 'p', texto: '**Sintoma 6: resultado depende de uma ou duas pessoas.** Quando elas saem ou se sobrecarregam, a área cai. A causa provável é conhecimento que não está documentado nem institucionalizado. Por onde começar: estruturação do processo e, depois, desenvolvimento do time para operar dentro dele.' },
      { tipo: 'p', texto: 'Repare que só um dos seis sintomas aponta primeiro para tecnologia. Os outros pedem decisão sobre processo, gestão ou habilidade.' },
      { tipo: 'h2', texto: 'Treinamento, consultoria ou CRM: qual a diferença na prática?' },
      {
        tipo: 'tabela',
        cabecalho: ['Critério', 'Treinamento', 'Consultoria', 'CRM / tecnologia'],
        linhas: [
          ['O que resolve', 'Falta de habilidade e repertório do time', 'Falta de processo, critérios e gestão', 'Falta de registro, visibilidade e automação'],
          ['Pergunta que responde', '"Nosso time sabe vender assim?"', '"Nossa área está desenhada para vender assim?"', '"Conseguimos enxergar e sustentar o que fazemos?"'],
          ['Quando faz sentido primeiro', 'O processo existe e é seguido, mas a execução é fraca', 'Não há processo claro, ou cada um faz do seu jeito', 'O processo é estável e o gargalo é operacional'],
          ['Risco principal', 'O aprendizado esfria sem reforço e sem cobrança da liderança', 'Virar documento que ninguém usa, se não houver implantação', 'Automatizar um processo ruim e gerar dado sem confiança'],
          ['Depende de', 'Líder que reforça o conteúdo no dia a dia', 'Decisão da liderança e tempo de implantação', 'Processo definido e time disposto a registrar'],
          ['Sinal de que funcionou', 'Mudança observável em reuniões e propostas', 'Etapas e critérios usados por todos, no mesmo idioma', 'Dados confiáveis alimentando a gestão'],
        ],
      },
      { tipo: 'p', texto: 'Nenhuma das três vias é boa ou ruim em si. Cada uma é a primeira escolha certa em um cenário e uma escolha prematura em outro.' },
      { tipo: 'h2', texto: 'O CRM resolve a área comercial sozinho?' },
      { tipo: 'p', texto: 'Não. O CRM é parte do processo, não substituto dele. Ele registra, organiza e dá visibilidade. Não define o que é um lead qualificado, não decide quando uma oportunidade avança e não conduz uma reunião de pipeline.' },
      { tipo: 'p', texto: 'Quando a empresa compra um CRM sem ter etapas, critérios e rotina de gestão, o time é obrigado a inventar essas regras na hora de configurar a ferramenta. O resultado costuma ser campos demais, preenchimento irregular e dados em que ninguém confia. Aí a conclusão errada aparece: "o CRM não funcionou".' },
      { tipo: 'p', texto: 'A ordem mais segura é: definir como a área vende, preparar o time e o líder para operar assim e só então configurar a tecnologia para sustentar o que já foi decidido. Em empresas com processo estável, o CRM entra cedo e traz ganho rápido. A regra é olhar para o processo, não para a ferramenta.' },
      { tipo: 'h2', texto: 'Como decidir por onde começar? Três perguntas de diagnóstico' },
      { tipo: 'p', texto: 'Antes de contratar qualquer coisa, responda com honestidade:' },
      { tipo: 'ol', itens: [
        '**Existe um processo escrito e seguido?** Se cada vendedor conduz o funil do seu jeito, o ponto de partida é estruturação, não treinamento nem ferramenta.',
        '**O líder tem rotina de gestão?** Se não há reunião de pipeline com critério, acompanhamento individual e indicadores, nenhuma outra via se sustenta no tempo.',
        '**O time executa o processo com qualidade?** Se o processo existe e é seguido, mas as conversas são fracas, treinamento é a prioridade. Se tudo isso está de pé e o problema é registro e escala, aí sim o CRM.',
      ] },
      { tipo: 'p', texto: 'Se a resposta à primeira pergunta for "não", comece por ela. Se for "sim" para as três e o gargalo for operacional, comece pela tecnologia. A maioria das empresas está no meio, e é por isso que a decisão raramente é uma via só.' },
      { tipo: 'h2', texto: 'Onde o Sales Club se encaixa?' },
      { tipo: 'p', texto: 'O Sales Club é um ecossistema de vendas B2B que reúne imersões, consultoria, formação, comunidade e tecnologia. A premissa é que as três vias, isoladas, deixam a empresa com parte do problema resolvido, e por isso elas aparecem integradas em um mesmo caminho.' },
      { tipo: 'p', texto: 'Na prática, isso aparece em formatos diferentes para momentos diferentes:' },
      { tipo: 'ul', itens: [
        '[**Imersão Sales Strategy**](/imersoes/sales-strategy): imersão presencial de 2 dias para empresários, CEOs e heads de vendas que querem estruturar funil, processos, indicadores e rotinas de gestão, e sair com um roteiro de 90 dias.',
        '[**Imersão Sales Leadership**](/imersoes/sales-leadership): imersão presencial de 2 dias (20h) para gestores comerciais que precisam instalar rotinas de gestão (1:1, revisão de funil e forecast), governança por etapa e CRM padronizado.',
        '[**Formação Sales Pro**](/sales-pro): formação online de 12 meses para profissionais de vendas, aplicada ao funil real de quem estuda.',
        '[**Máquina de Vendas**](/servicos/maquina-de-vendas): serviço de implementação, com um squad de especialistas que estrutura processos, pessoas, ferramentas e gestão em três fases: diagnóstico, implementação e operação assistida. A tecnologia entra como apoio ao processo.',
        '[**ELITE**](/elite): comunidade de empresários, com capacitação contínua, mentoria e networking, para manter troca e repertório com outros empresários depois que o trabalho estruturado acontece.',
      ] },
      { tipo: 'p', texto: 'Não existe pacote único. O ponto de partida sai de um [diagnóstico comercial](/servicos/diagnostico-comercial), que avalia 8 pilares da operação e aponta onde estão os gargalos, o que ajuda a ver qual dos seis sintomas acima descreve a sua e qual das três vias deve vir primeiro. Pode ser que a resposta seja treinamento, ou CRM, ou outra coisa. O diagnóstico existe justamente para não vender o que a empresa não precisa.' },
      { tipo: 'p', texto: 'A convicção que orienta o trabalho cabe em uma frase: vendas não é talento. É processo.' },
      { tipo: 'p', texto: '**Próximo passo:** faça o diagnóstico comercial gratuito do Sales Club. Em cerca de 5 minutos você recebe um score por pilar e recomendações práticas para priorizar.' },
      { tipo: 'cta', texto: 'Fazer o diagnóstico comercial (5 min)', href: '/servicos/diagnostico-comercial' },
      { tipo: 'p', texto: 'Se quiser entender também como as inteligências artificiais descrevem a sua empresa quando um comprador pergunta sobre o seu mercado, existe um teste gratuito de visibilidade em IA, como ferramenta complementar. O raciocínio está em [Sua empresa aparece quando o comprador pergunta à IA quem resolve o problema dele?](/conteudo/presenca-online-para-assistentes-e-agentes-de-ia).' },
      { tipo: 'cta', texto: 'Fazer o teste gratuito de visibilidade em IA', href: 'https://diagnostico.mudacao.com.br/aeo-geo?utm_source=blog&utm_medium=artigo&utm_campaign=aeo-geo' },
    ],
    faq: [
      { pergunta: 'Devo contratar treinamento, consultoria ou CRM primeiro?', resposta: 'Depende do diagnóstico. Se não há processo definido, comece pela consultoria de estruturação. Se o processo existe e é seguido, mas a execução é fraca, comece pelo treinamento. Se processo e execução estão de pé e o gargalo é registro e visibilidade, comece pelo CRM. Na dúvida, o primeiro passo é diagnosticar, não comprar.' },
      { pergunta: 'Dá para organizar vendas só com um CRM?', resposta: 'Não de forma sustentável. O CRM registra e organiza o que a empresa já decidiu, mas não define etapas, critérios de qualificação nem rotina de gestão. Sem isso, a ferramenta tende a gerar dados inconsistentes e baixa adesão do time. Ele funciona melhor como parte de um processo comercial estruturado.' },
      { pergunta: 'Qual a diferença entre consultoria e treinamento comercial?', resposta: 'Treinamento desenvolve habilidade: como conduzir uma descoberta, negociar, apresentar proposta. Consultoria estrutura a área: define processo, critérios, papéis, indicadores e rotina de gestão. O treinamento ensina o time a jogar melhor. A consultoria define como o jogo é jogado. Quando o processo não existe, treinar o time sem estruturar a área costuma ter efeito curto.' },
    ],
  },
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
