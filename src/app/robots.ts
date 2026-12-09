import type { MetadataRoute } from 'next'
import { siteConfig } from '@/lib/site'

/**
 * robots.txt — LIBERA explicitamente os crawlers de IA (GEO §8B.1).
 * Bloqueia apenas rotas internas (/api, /styleguide).
 * Sem linhas Content-Signal: a política de uso para treino de IA é decisão do Felipe, não de infra.
 */
export default function robots(): MetadataRoute.Robots {
  const aiBots = [
    'GPTBot',
    'OAI-SearchBot',
    'ChatGPT-User',
    'ClaudeBot',
    'anthropic-ai',
    'PerplexityBot',
    'Google-Extended',
    'Bingbot',
    'CCBot',
    'Amazonbot',
    // Agentes de busca/assistentes (acesso sob demanda do usuário) e Apple Intelligence
    'Claude-SearchBot',
    'Claude-User',
    'Perplexity-User',
    'Applebot-Extended',
  ]

  return {
    rules: [
      { userAgent: '*', allow: '/', disallow: ['/api/', '/studio', '/styleguide'] },
      ...aiBots.map((bot) => ({ userAgent: bot, allow: '/', disallow: ['/api/', '/studio'] })),
    ],
    sitemap: `${siteConfig.url}/sitemap.xml`,
    host: siteConfig.url,
  }
}
