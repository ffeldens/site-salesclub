import { getMirrorPages, mirrorPath } from '@/lib/markdown'

/**
 * Espelhos Markdown (/md/<rota>.md) gerados de src/content no build.
 * Home em /md/index.md. Ver src/lib/markdown.ts.
 */
export const dynamic = 'force-static'
export const revalidate = 3600
export const dynamicParams = false

const toSegments = (route: string) => mirrorPath(route).replace(/^\/md\//, '').split('/')

export async function generateStaticParams() {
  return (await getMirrorPages()).map((p) => ({ path: toSegments(p.route) }))
}

export async function GET(_req: Request, { params }: { params: Promise<{ path: string[] }> }) {
  const { path } = await params
  const wanted = path.join('/')
  const hit = (await getMirrorPages()).find((p) => toSegments(p.route).join('/') === wanted)
  if (!hit) return new Response('Not found', { status: 404 })
  return new Response(hit.md, {
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'Cache-Control': 'public, max-age=0, s-maxage=3600, stale-while-revalidate=86400',
      'Link': `<${hit.route === '/' ? '/' : hit.route}>; rel="canonical"`,
    },
  })
}
