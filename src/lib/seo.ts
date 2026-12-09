import type { Metadata } from 'next'
import { siteConfig } from './site'

const MIRROR_ROUTES = new Set([
  '/', '/imersoes', '/servicos', '/corporate', '/universidade', '/sales-pro', '/metodo',
  '/sales-club-pelo-brasil', '/conteudo', '/sobre', '/cases', '/elite', '/sales-advisory',
  '/destino-futuro', '/sales-village', '/podcast', '/contato',
])
const MIRROR_PREFIXES = ['/imersoes/', '/servicos/', '/conteudo/']

function hasMirror(path: string) {
  return MIRROR_ROUTES.has(path) || MIRROR_PREFIXES.some((p) => path.startsWith(p))
}
function mirrorPath(route: string) {
  return route === '/' ? '/md/index.md' : `/md${route}.md`
}

/**
 * Helpers de SEO (CLAUDE.md §7). `buildMetadata` padroniza title/description/
 * canonical/OG/Twitter por rota; `organizationJsonLd` alimenta o E-E-A-T.
 */

type BuildMetadataArgs = {
  title?: string
  description?: string
  path?: string
  noindex?: boolean
}

export function buildMetadata({
  title,
  description,
  path = '/',
  noindex = false,
}: BuildMetadataArgs = {}): Metadata {
  const fullTitle = title ? `${title} · ${siteConfig.name}` : `${siteConfig.name} — ${siteConfig.tagline}`
  const desc = description ?? siteConfig.description
  const url = new URL(path, siteConfig.url).toString()

  return {
    title: fullTitle,
    description: desc,
    alternates: {
      canonical: url,
      // Espelho Markdown para LLMs (/md/...), gerado em src/lib/markdown.ts
      ...(hasMirror(path) ? { types: { 'text/markdown': mirrorPath(path) } } : {}),
    },
    robots: noindex ? { index: false, follow: false } : { index: true, follow: true },
    openGraph: {
      type: 'website',
      siteName: siteConfig.name,
      title: fullTitle,
      description: desc,
      url,
      locale: 'pt_BR',
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description: desc,
    },
  }
}

/** @id canônicos: toda página liga provider/publisher/organizer a estes nós. */
export const ORGANIZATION_ID = `${siteConfig.url}/#organization`
export const WEBSITE_ID = `${siteConfig.url}/#website`

/** Referência por @id ao nó Organization canônico (provider, publisher, organizer). */
export const organizationRef = { '@id': ORGANIZATION_ID }

/**
 * JSON-LD canônico (Organization + WebSite) — incluído no layout raiz, único em
 * todo o site. Os dados vêm de `siteConfig` (mesmos textos visíveis no Footer).
 */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORGANIZATION_ID,
        name: siteConfig.name,
        legalName: siteConfig.legalName,
        description: siteConfig.description,
        url: siteConfig.url,
        slogan: siteConfig.tagline,
        logo: {
          '@type': 'ImageObject',
          url: `${siteConfig.url}/brand/salesclub-logo-dark.svg`,
        },
        image: `${siteConfig.url}/brand/salesclub-logo-dark.svg`,
        areaServed: 'BR',
        knowsAbout: [
          'Treinamento de vendas',
          'Educação corporativa em vendas',
          'Previsibilidade em vendas',
          'Máquina de vendas',
          'Liderança comercial',
          'Método DREG',
        ],
        address: {
          '@type': 'PostalAddress',
          streetAddress: 'R. Verbo Divino, 2001, 17º andar, Torre A, Chácara Santo Antônio',
          addressLocality: 'São Paulo',
          addressRegion: 'SP',
          postalCode: '04719-002',
          addressCountry: 'BR',
        },
        sameAs: Object.values(siteConfig.social).filter(Boolean),
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: 'pt-BR',
        publisher: organizationRef,
      },
    ],
  }
}
