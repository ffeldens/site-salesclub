/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    formats: ['image/avif', 'image/webp'],
    // SVGs próprios da marca (logos em /public/brand). Conteúdo confiável.
    dangerouslyAllowSVG: true,
    contentDispositionType: 'attachment',
    contentSecurityPolicy: "default-src 'self'; script-src 'none'; sandbox;",
    remotePatterns: [
      // CDN do Sanity (quando o CMS for plugado na Fase 4)
      { protocol: 'https', hostname: 'cdn.sanity.io' },
      // Thumbnails de vídeo Vimeo
      { protocol: 'https', hostname: 'i.vimeocdn.com' },
      // Thumbnails de vídeo do YouTube (depoimentos do Sales Strategy)
      { protocol: 'https', hostname: 'i.ytimg.com' },
    ],
  },
  // Headers de segurança (RNF §11 do PRD)
  async headers() {
    return [
      // Descoberta para agentes/LLMs (llms.txt, espelho Markdown, catálogo e skill)
      {
        source: '/',
        headers: [
          {
            key: 'Link',
            value: [
              '</llms.txt>; rel="describedby"; type="text/markdown"',
              '</md/index.md>; rel="alternate"; type="text/markdown"',
              '</.well-known/ai-catalog.json>; rel="ai-catalog"; type="application/json"',
              '</.well-known/agent-skills/index.json>; rel="describedby"; type="application/json"',
            ].join(', '),
          },
        ],
      },
      {
        source: '/.well-known/:path*',
        headers: [{ key: 'Access-Control-Allow-Origin', value: '*' }],
      },
      {
        source: '/:path*',
        headers: [
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'X-DNS-Prefetch-Control', value: 'on' },
          {
            key: 'Strict-Transport-Security',
            value: 'max-age=63072000; includeSubDomains; preload',
          },
        ],
      },
    ]
  },
  // Redirects 301 das URLs antigas (Fase 5 — placeholder; preencher na migração).
  // Ver docs/PRD.md §4 e CLAUDE.md §4 "Migração".
  // /_md/... (padrão da referência) -> /md/... (pasta com prefixo _ não vira rota no App Router)
  async rewrites() {
    return [
      { source: '/_md/index.md', destination: '/md/index.md' },
      { source: '/_md/:path*/index.md', destination: '/md/:path*.md' },
    ]
  },
  async redirects() {
    return [
      // Canônico: www → apex (salesclub.com.br). Evita conteúdo duplicado.
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'www.salesclub.com.br' }],
        destination: 'https://salesclub.com.br/:path*',
        permanent: true,
      },
      // Domínio temporário do MVP → canônico (elimina conteúdo duplicado).
      {
        source: '/:path*',
        has: [{ type: 'host', value: 'sc.mudacao.com.br' }],
        destination: 'https://salesclub.com.br/:path*',
        permanent: true,
      },
      // Corporate consolidado em página única com âncoras (P2.5)
      { source: '/corporate/capacitacoes', destination: '/corporate#capacitacoes', permanent: true },
      { source: '/corporate/palestras', destination: '/corporate#palestras', permanent: true },
      { source: '/corporate/convencoes', destination: '/corporate#convencoes', permanent: true },
      { source: '/corporate/projetos-especiais', destination: '/corporate#projetos-especiais', permanent: true },
      { source: '/corporate/mentoria', destination: '/corporate#mentoria', permanent: true },
      // Rebrand Sales Board → Sales Advisory
      { source: '/sales-board', destination: '/sales-advisory', permanent: true },
      // Sales AI descontinuada: URL indexada e presente em materiais antigos
      { source: '/imersoes/sales-ai', destination: '/imersoes', permanent: true },
      { source: '/imersao-presencial/sales-ai', destination: '/imersoes', permanent: true },
      // 301 das URLs antigas (WordPress): imersões presenciais → /imersoes/*
      { source: '/imersao-presencial/:slug*', destination: '/imersoes/:slug*', permanent: true },
      // Sales Pro tem página de venda própria (/sales-pro); a seção na Universidade continua
      { source: '/universidade/sales-pro', destination: '/sales-pro', permanent: true },
      // TODO(Fase 5): demais URLs antigas do WordPress conforme a lista do Felipe.
    ]
  },
}

export default nextConfig
