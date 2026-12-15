import type { Metadata } from 'next'
import { siteConfig, solutionsMenu, primaryNav } from '@/lib/site'
import { getMentores, getStats, getFaqHome } from '@/lib/content'
import type { Faq, Mentor, Stat } from '@/lib/content'
import { getImersoes } from '@/content/imersoes'
import type { Imersao } from '@/content/imersoes'
import { getServicos } from '@/content/servicos'
import type { Servico } from '@/content/servicos'
import { getCorporateOfertas } from '@/content/corporate'
import { getCurso } from '@/content/universidade'
import { getUniversidadeSC } from '@/content/universidade-sc'
import { dregEtapas, dregMapa, referenciasMetodo } from '@/content/metodo'
import { getSalesClubPeloBrasil } from '@/content/eventos'
import { getPosts } from '@/content/conteudo'
import type { Bloco, Post } from '@/content/conteudo'
import { getCases } from '@/content/cases'
import type { Case } from '@/content/cases'
import { getVideoDepoimentos } from '@/content/depoimentos-video'
import { getResultadosElite } from '@/content/elite-membros'
import { getEmpresasElite } from '@/content/elite'
import { ecossistemaPilares } from '@/content/ecossistema'

/**
 * Espelhos em Markdown para LLMs/agentes (servidos em /md/<rota>.md).
 *
 * Tudo é gerado no build a partir de `src/content/*` e `src/lib/*` (fonte de
 * verdade do site); nada é mantido à mão. Páginas cujo texto vive no TSX
 * (ELITE, Advisor, Sales Village, Destino Futuro, Podcast, Contato) usam o
 * `metadata` da própria página (título/descrição) + fatos de `siteConfig`/content,
 * e apontam para a URL canônica para o texto completo.
 */

export type MirrorPage = { route: string; md: string }

const SITE = siteConfig.url

/** Caminho do espelho de uma rota ('/' → /md/index.md, '/sobre' → /md/sobre.md). */
export function mirrorPath(route: string): string {
  return route === '/' ? '/md/index.md' : `/md${route}.md`
}

// ---------- helpers de formatação ----------

const clean = (t: string) => t.replace(/[ \t]+\n/g, '\n').trim()
const abs = (href: string) => (href.startsWith('http') ? href : `${SITE}${href}`)
const bullets = (items: string[]) => items.map((i) => `- ${i}`).join('\n')
const faqMd = (items: Faq[]) =>
  items.map((f) => `### ${f.pergunta}\n\n${f.resposta}`).join('\n\n')
const mentoresMd = (m: Mentor[]) => m.map((x) => `- **${x.nome}**, ${x.cargo}. ${x.bio}`).join('\n')
const statsMd = (s: Stat[]) => s.map((x) => `- ${x.valor} ${x.label}`).join('\n')

function page(route: string, title: string, description: string, body: string): MirrorPage {
  const url = route === '/' ? SITE : `${SITE}${route}`
  const front = [
    '---',
    `title: ${JSON.stringify(title)}`,
    `description: ${JSON.stringify(description)}`,
    `url: ${url}`,
    'lang: pt-BR',
    `site: ${siteConfig.name}`,
    '---',
  ].join('\n')
  return { route, md: `${front}\n\n${clean(body)}\n` }
}

/** Título/descrição vindos do `metadata` exportado pela própria página. */
async function meta(load: () => Promise<{ metadata: Metadata }>) {
  const { metadata } = await load()
  return { title: String(metadata.title ?? siteConfig.name), description: String(metadata.description ?? '') }
}

// ---------- páginas com conteúdo em src/content ----------

function imersaoMd(im: Imersao): MirrorPage {
  const body = [
    `# ${im.headline}`,
    im.subtitulo,
    `**Formato:** ${im.formato}${im.data ? ` · **Data:** ${im.data}` : ''} · **Local:** ${im.local}`,
    `## Resumo\n\n${im.resumo}`,
    im.descricao,
    `## Módulos\n\n${im.modulos.map((m) => `${m.numero}. **${m.titulo}**. ${m.descricao}`).join('\n')}`,
    `## Mentores\n\n${mentoresMd(im.mentores)}`,
    `## O que você leva\n\n${bullets(im.beneficios)}`,
    `## Para quem é\n\n${bullets(im.paraQuem)}`,
    `## Perguntas frequentes\n\n${faqMd(im.faq)}`,
    `Aplicar para a turma: ${SITE}/imersoes/${im.slug}`,
  ].join('\n\n')
  return page(`/imersoes/${im.slug}`, `${im.titulo} · ${siteConfig.name}`, im.resumo, body)
}

function servicoMd(s: Servico): MirrorPage {
  const parts = [
    `# ${s.headline}`,
    s.subtitulo,
    `## Resumo\n\n${s.resumo}`,
    s.descricao,
  ]
  if (s.categoriaFrase) parts.push(s.categoriaFrase)
  if (s.casesDestaque) parts.push(s.casesDestaque.replace(/\]\((\/[^)]*)\)/g, `](${SITE}$1)`))
  const lista = (b: { titulo: string; abertura: string; itens: { titulo: string; texto: string }[] }) =>
    `## ${b.titulo}\n\n${b.abertura}\n\n${b.itens.map((i) => `- **${i.titulo}** ${i.texto}`).join('\n')}`
  if (s.sinais) parts.push(`${lista(s.sinais)}\n\n${s.sinais.fecho}`)
  if (s.custoOculto) parts.push(lista(s.custoOculto))
  if (s.improvisoXEstrutura) {
    const t = s.improvisoXEstrutura
    parts.push(
      `## ${t.titulo}\n\n${t.abertura}\n\n| Improviso | Estrutura |\n|---|---|\n${t.linhas.map(([x, y]) => `| ${x} | ${y} |`).join('\n')}\n\n${t.fecho}`,
    )
  }
  if (s.componentes?.length)
    parts.push(`## Componentes\n\n${s.componentes.map((c) => `- **${c.titulo}**. ${c.descricao}`).join('\n')}`)
  if (s.fases?.length)
    parts.push(
      `## Fases\n\n${s.fases
        .map(
          (f) =>
            `${f.numero}. **${f.titulo}**. ${f.descricao}${f.entregas?.length ? `\n   - Entregas: ${f.entregas.join('; ')}` : ''}`,
        )
        .join('\n')}`,
    )
  if (s.seisEntregas) parts.push(lista(s.seisEntregas))
  if (s.naPratica) parts.push(lista(s.naPratica))
  if (s.squad?.length) parts.push(`## Squad\n\n${mentoresMd(s.squad)}`)
  if (s.diferenciais.length) parts.push(`## Diferenciais\n\n${bullets(s.diferenciais)}`)
  parts.push(`## Benefícios\n\n${bullets(s.beneficios)}`, `## Para quem é\n\n${bullets(s.paraQuem)}`)
  parts.push(`## Perguntas frequentes\n\n${faqMd(s.faq)}`)
  return page(`/servicos/${s.slug}`, `${s.titulo} · ${siteConfig.name}`, s.resumo, parts.join('\n\n'))
}

function blocosMd(corpo: Bloco[]): string {
  return corpo
    .map((b) =>
      b.tipo === 'h2'
        ? `## ${b.texto}`
        : b.tipo === 'h3'
          ? `### ${b.texto}`
          : b.tipo === 'ul'
            ? bullets(b.itens)
            : b.tipo === 'ol'
              ? b.itens.map((i, n) => `${n + (b.inicio ?? 1)}. ${i}`).join('\n')
              : b.tipo === 'cta'
                ? `[${b.texto}](${b.href})`
                : b.tipo === 'nota'
                  ? `---\n\n*${b.texto}*`
                  : b.tipo === 'tabela'
                    ? [
                        `| ${b.cabecalho.join(' | ')} |`,
                        `| ${b.cabecalho.map(() => '---').join(' | ')} |`,
                        ...b.linhas.map((l) => `| ${l.join(' | ')} |`),
                      ].join('\n')
                    : b.texto,
    )
    .join('\n\n')
}

function caseMd(c: Case): MirrorPage {
  const body = [
    `# ${c.titulo}`,
    `Publicado em ${c.dataPublicacao} · Atualizado em ${c.dataAtualizacao} · Programa: ${c.programa} · Setor: ${c.setor} · Região: ${c.regiao}`,
    c.resumo,
    blocosMd(c.corpo),
    `## Perguntas frequentes\n\n${faqMd(c.faq)}`,
  ].join('\n\n')
  return page(`/cases/${c.slug}`, `${c.titulo} · ${siteConfig.name}`, c.metaDescription, body)
}

function postMd(p: Post): MirrorPage {
  let corpo = ''
  if (p.corpo?.length) {
    corpo = blocosMd(p.corpo)
  } else if (p.body?.length) {
    // Portable text do Sanity: só texto dos blocos (títulos e parágrafos).
    corpo = (p.body as unknown as { _type: string; style?: string; children?: { text?: string }[] }[])
      .filter((b) => b._type === 'block')
      .map((b) => {
        const t = (b.children ?? []).map((c) => c.text ?? '').join('')
        return b.style === 'h2' ? `## ${t}` : b.style === 'h3' ? `### ${t}` : t
      })
      .join('\n\n')
  }
  const body = [
    `# ${p.titulo}`,
    `Publicado em ${p.dataPublicacao} · Atualizado em ${p.dataAtualizacao} · Categoria: ${p.categoria} · Autor: ${p.autor}`,
    p.resumo,
    corpo,
    p.faq?.length ? `## Perguntas frequentes\n\n${faqMd(p.faq)}` : '',
  ]
    .filter(Boolean)
    .join('\n\n')
  return page(`/conteudo/${p.slug}`, `${p.titulo} · ${siteConfig.name}`, p.resumo, body)
}

function universidadeMd(): MirrorPage {
  const u = getUniversidadeSC()
  const body = [
    `# ${u.hero.title}`,
    u.hero.subtitle,
    `## Resumo\n\n${u.resumo}`,
    `## Propósito\n\n${u.proposito.intro}\n\n${bullets(u.proposito.itens)}\n\n${u.proposito.fecho}`,
    `## Pilares\n\n${u.pilares.map((p) => `### ${p.numero}. ${p.titulo} (${p.nivel})\n\n${bullets(p.itens)}`).join('\n\n')}`,
    `## Recursos\n\n${u.recursos.map((r) => `- **${r.titulo}**. ${r.descricao}`).join('\n')}`,
    `## Para quem é\n\n${u.paraQuem.map((r) => `- **${r.titulo}**. ${r.descricao}`).join('\n')}`,
    `## O que não fazemos\n\n${u.alinhamento.intro}\n\n${bullets(u.alinhamento.itens)}`,
    `## Implementação\n\n${u.implementacao.map((p) => `${Number(p.numero)}. **${p.titulo}**. ${p.descricao}`).join('\n')}\n\n${u.implementacaoNota}`,
    `## Planos\n\n${u.planos.map((p) => `- ${p.nome}: ${p.faixa} (${p.preco})`).join('\n')}`,
    `## Resultados relatados\n\n${statsMd(u.roi.metricas)}`,
    `## Perguntas frequentes\n\n${faqMd(u.faq)}`,
    `Formação Sales Pro (programa da Universidade): ${SITE}/sales-pro`,
  ].join('\n\n')
  return page('/universidade', `Universidade Sales Club · ${siteConfig.name}`, u.resumo, body)
}

function salesProMd(): MirrorPage | null {
  const c = getCurso('sales-pro')
  if (!c) return null
  const body = [
    `# ${c.titulo}`,
    c.headline,
    c.subtitulo,
    `**Duração:** ${c.duracao} · **Formato:** ${c.formato}`,
    `## Resumo\n\n${c.resumo}`,
    `## Benefícios\n\n${c.beneficios.map((b) => `- **${b.titulo}**. ${b.descricao}`).join('\n')}`,
    `## Pilares\n\n${c.pilares.map((b) => `- **${b.titulo}**. ${b.descricao}`).join('\n')}`,
    `## Módulos\n\n${c.modulos.map((m) => `- ${m.periodo}: ${m.titulo} (${m.eixo})`).join('\n')}`,
    `## Metodologia\n\n${c.metodologia.map((b) => `- **${b.titulo}**. ${b.descricao}`).join('\n')}`,
    `## ${c.certificacao.titulo}\n\n${c.certificacao.descricao}\n\n${bullets(c.certificacao.requisitos)}`,
    `## Instrutores\n\n${mentoresMd(c.instrutores)}`,
    `## Para quem é\n\n${c.paraQuem.map((b) => `- **${b.titulo}**. ${b.descricao}`).join('\n')}`,
    `## O que está incluído\n\n${bullets(c.incluido)}`,
    `## Perguntas frequentes\n\n${faqMd(c.faq)}`,
    `Valores e matrícula: confirme sempre em ${SITE}/sales-pro.`,
  ].join('\n\n')
  return page('/sales-pro', `${c.titulo} · ${siteConfig.name}`, c.resumo, body)
}

function metodoMd(): MirrorPage {
  const r = referenciasMetodo
  const body = [
    '# Método DREG',
    'DREG (Desenhar, Recrutar, Educar e Gerenciar) é o método do Sales Club para construir uma máquina de vendas previsível.',
    `## Etapas\n\n${dregEtapas.map((e) => `- **${e.letra}. ${e.titulo}**. ${e.descricao}`).join('\n')}`,
    `## Soluções por etapa\n\n${dregMapa
      .map((m) => `- **${m.etapa}**: ${m.solucoes.map((s) => `[${s.label}](${abs(s.href)})`).join(', ')}`)
      .join('\n')}`,
    `## Referências\n\nA ${r.metodologia.rotulo} é o modelo prático que implementa o DREG: ${abs(r.metodologia.href)}. O livro "${r.livro.titulo}", de ${r.livro.autor}, apresenta ${r.livro.descricao}.`,
  ].join('\n\n')
  return page('/metodo', `Método DREG · ${siteConfig.name}`, 'Método DREG: Desenhar, Recrutar, Educar e Gerenciar, o método do Sales Club para uma máquina de vendas previsível.', body)
}

function peloBrasilMd(): MirrorPage {
  const e = getSalesClubPeloBrasil()
  const ed = (x: { cidade: string; uf: string; data: string; status?: string; local?: string }) =>
    `- ${x.cidade}/${x.uf}: ${x.data}${x.status ? ` (${x.status})` : ''}${x.local ? `, ${x.local}` : ''}`
  const body = [
    `# ${e.titulo}`,
    e.headline,
    e.subtitulo,
    `**Formato:** ${e.formato}`,
    `## Resumo\n\n${e.resumo}`,
    e.descricao,
    `## Pilares\n\n${e.pilares.map((p) => `- **${p.titulo}**. ${p.descricao}`).join('\n')}`,
    `## Como funciona\n\n${e.comoFunciona.map((p) => `${p.numero}. **${p.titulo}**. ${p.descricao}`).join('\n')}`,
    `## Agenda\n\n${e.proximasEdicoes.map(ed).join('\n')}`,
    `## Últimas edições\n\n${e.ultimasEdicoes.map(ed).join('\n')}`,
    `## Mentores\n\n${mentoresMd(e.mentores)}`,
    `## Para quem é\n\n${bullets(e.paraQuem)}`,
    `## Não é para você se\n\n${bullets(e.naoEhParaVoce)}`,
  ].join('\n\n')
  return page('/sales-club-pelo-brasil', `${e.titulo} · ${siteConfig.name}`, e.resumo, body)
}

// ---------- montagem ----------

export async function getMirrorPages(): Promise<MirrorPage[]> {
  const pages: MirrorPage[] = []
  const imersoes = getImersoes()
  const servicos = getServicos()
  const posts = await getPosts()

  // Home
  pages.push(
    page(
      '/',
      `${siteConfig.name}: ${siteConfig.tagline}`,
      siteConfig.description,
      [
        `# ${siteConfig.name}`,
        `${siteConfig.tagline}. ${siteConfig.description}`,
        `## Números\n\n${statsMd(getStats())}`,
        `## Soluções\n\n${solutionsMenu
          .map(
            (g) =>
              `### ${g.label}\n\n${g.items.map((i) => `- [${i.label}](${abs(i.href)})${i.description ? `: ${i.description}` : ''}`).join('\n')}`,
          )
          .join('\n\n')}`,
        `## Páginas\n\n${primaryNav.map((i) => `- [${i.label}](${abs(i.href)})`).join('\n')}`,
        `## Ecossistema\n\n${ecossistemaPilares
          .map(
            (p) =>
              `### ${p.titulo}\n\n${p.descricao}\n\n${p.itens
                .map((i) => `- [${i.label}](${abs(i.href)})${i.rotulo ? `. ${i.rotulo}` : ''}`)
                .join('\n')}`,
          )
          .join('\n\n')}`,
        `## Perguntas frequentes\n\n${faqMd(getFaqHome())}`,
        `Sede: ${siteConfig.address}. Contato: ${SITE}/contato`,
      ].join('\n\n'),
    ),
  )

  // Imersões
  pages.push(
    page(
      '/imersoes',
      `Imersões · ${siteConfig.name}`,
      'Imersões presenciais do Sales Club para a liderança comercial.',
      [
        '# Imersões',
        imersoes
          .map((i) => `- [${i.titulo}](${SITE}/imersoes/${i.slug})${i.data ? `. ${i.data}` : ''}: ${i.resumo}`)
          .join('\n'),
      ].join('\n\n'),
    ),
    ...imersoes.map(imersaoMd),
  )

  // Serviços
  pages.push(
    page(
      '/servicos',
      `Serviços · ${siteConfig.name}`,
      'Serviços de consultoria comercial do Sales Club.',
      ['# Serviços', servicos.map((s) => `- [${s.titulo}](${SITE}/servicos/${s.slug}): ${s.resumo}`).join('\n')].join('\n\n'),
    ),
    ...servicos.map(servicoMd),
  )

  // Corporate
  const corp = getCorporateOfertas()
  pages.push(
    page(
      '/corporate',
      `Corporate · ${siteConfig.name}`,
      'Soluções corporativas de vendas para grandes contas: capacitações, palestras, convenções, projetos especiais e mentoria.',
      [
        '# Corporate',
        corp
          .map((o) => `## ${o.titulo}\n\n${o.headline}\n\n${o.resumo}\n\n${bullets(o.itens)}`)
          .join('\n\n'),
      ].join('\n\n'),
    ),
  )

  pages.push(universidadeMd())
  const sp = salesProMd()
  if (sp) pages.push(sp)
  pages.push(metodoMd(), peloBrasilMd())

  // Conteúdo
  pages.push(
    page(
      '/conteudo',
      `Conteúdo · ${siteConfig.name}`,
      'Artigos do Sales Club sobre gestão comercial, previsibilidade e liderança de vendas.',
      ['# Conteúdo', posts.map((p) => `- [${p.titulo}](${SITE}/conteudo/${p.slug}) (${p.dataPublicacao}): ${p.resumo}`).join('\n')].join('\n\n'),
    ),
    ...posts.map(postMd),
  )

  // Sobre
  const sobre = await meta(() => import('@/app/sobre/page'))
  pages.push(
    page(
      '/sobre',
      sobre.title,
      sobre.description,
      [
        '# Sobre o Sales Club',
        sobre.description,
        `## Números\n\n${statsMd(getStats())}`,
        `## Mentores e sócios\n\n${mentoresMd(getMentores())}`,
        `## Dados institucionais\n\n- Razão: ${siteConfig.legalName} · CNPJ ${siteConfig.cnpj}\n- Sede: ${siteConfig.address}`,
      ].join('\n\n'),
    ),
  )

  // Cases nomeados + depoimentos em vídeo
  const casesNomeados = await getCases()
  const cases = await meta(() => import('@/app/cases/page'))
  pages.push(
    page(
      '/cases',
      cases.title,
      cases.description,
      [
        '# Cases e depoimentos',
        cases.description,
        `## Cases de clientes\n\n${casesNomeados
          .map((c) => `- [${c.empresa}](${SITE}/cases/${c.slug}) (${c.setor}, ${c.programa}): ${c.resumo}`)
          .join('\n')}`,
        `## Depoimentos em vídeo\n\n${getVideoDepoimentos()
          .map((d) => `- **${d.empresa}**${d.segmento ? ` (${d.segmento})` : ''}${d.quote ? `: ${d.quote}` : ''}${d.pessoa ? ` (${d.pessoa})` : ''}`)
          .join('\n')}`,
      ].join('\n\n'),
    ),
    ...casesNomeados.map(caseMd),
  )

  // ELITE
  const elite = await meta(() => import('@/app/elite/page'))
  pages.push(
    page(
      '/elite',
      elite.title,
      elite.description,
      [
        '# ELITE',
        elite.description,
        `## Resultados relatados por membros\n\n${getResultadosElite()
          .map((r) => `- ${r.empresa}: ${r.destaque} ${r.contexto}`)
          .join('\n')}`,
        'A Soldiers Nutrition, empresa de suplementação e alta performance de São Paulo, entrou no ELITE em momento de crescimento acelerado e usou as mentorias, as alianças com empresários da comunidade e a exposição nos canais do Sales Club. O crescimento foi de +1.990% em 2 anos, resultado do contexto ELITE, e não de um projeto de processo comercial. Leia o [case da Soldiers Nutrition](' + SITE + '/cases/soldiers-nutrition).',
        `## Empresas na comunidade\n\n${getEmpresasElite()
          .map((e) => e.nome)
          .join(', ')}`,
        `Texto completo e candidatura: ${SITE}/elite`,
      ].join('\n\n'),
    ),
  )

  // Páginas com texto no TSX: metadata da página + remissão à URL canônica
  const resumidas: { route: string; load: () => Promise<{ metadata: Metadata }>; h1: string; extra?: string }[] = [
    { route: '/sales-advisory', load: () => import('@/app/sales-advisory/page'), h1: 'ELITE Advisor' },
    { route: '/destino-futuro', load: () => import('@/app/destino-futuro/page'), h1: 'Destino Futuro' },
    {
      route: '/sales-village',
      load: () => import('@/app/sales-village/page'),
      h1: 'Sales Village',
      extra: `Endereço: ${siteConfig.address}`,
    },
    { route: '/podcast', load: () => import('@/app/podcast/page'), h1: 'Podcast', extra: `Spotify: ${siteConfig.social.spotify}\nYouTube: ${siteConfig.social.youtube}` },
    { route: '/contato', load: () => import('@/app/contato/page'), h1: 'Contato', extra: `Sede: ${siteConfig.address}` },
  ]
  for (const p of resumidas) {
    const m = await meta(p.load)
    pages.push(
      page(
        p.route,
        m.title,
        m.description,
        [`# ${p.h1}`, m.description, p.extra ?? '', `Detalhes, datas e valores: confirme na página oficial ${SITE}${p.route}`]
          .filter(Boolean)
          .join('\n\n'),
      ),
    )
  }

  return pages
}
