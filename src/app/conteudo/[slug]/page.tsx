import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { buildMetadata, organizationRef } from '@/lib/seo'
import { siteConfig } from '@/lib/site'
import { PageShell } from '@/components/PageShell'
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd'
import { Section } from '@/components/ui/Section'
import { Badge } from '@/components/ui/Badge'
import { FAQ } from '@/components/blocks/FAQ'
import { AnswerBlock } from '@/components/blocks/AnswerBlock'
import { NewsletterForm } from '@/components/blocks/NewsletterForm'
import { PortableBody } from '@/components/PortableBody'
import { formatDate } from '@/lib/format'
import { Button } from '@/components/ui/Button'
import { getPost, getPosts } from '@/content/conteudo'

export const revalidate = 60

/** Negrito inline simples (**texto**) nos blocos dos seeds. */
function Bold({ t }: { t: string }) {
  return (
    <>
      {t.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 === 1 ? <strong key={i} className="text-paper">{part}</strong> : part,
      )}
    </>
  )
}

/** Negrito e links inline ([texto](url)) nos blocos dos seeds. */
function Inline({ t }: { t: string }) {
  return (
    <>
      {t.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
        const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
        if (!m) return <Bold key={i} t={part} />
        const [, label = '', href = ''] = m
        const cls = 'text-brand-vivid underline underline-offset-2 hover:text-paper'
        return href.startsWith('/') ? (
          <Link key={i} href={href} className={cls}>
            <Bold t={label} />
          </Link>
        ) : (
          <a key={i} href={href} className={cls}>
            <Bold t={label} />
          </a>
        )
      })}
    </>
  )
}

export async function generateStaticParams() {
  return (await getPosts()).map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const p = await getPost(slug)
  if (!p) return buildMetadata({ title: 'Artigo não encontrado', noindex: true })
  return buildMetadata({ title: p.metaTitle ?? p.titulo, description: p.metaDescription ?? p.resumo, path: `/conteudo/${p.slug}` })
}

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = await getPost(slug)
  if (!p) notFound()

  const url = `${siteConfig.url}/conteudo/${p.slug}`
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: p.titulo,
    description: p.resumo,
    datePublished: p.dataPublicacao,
    dateModified: p.dataAtualizacao,
    author: { '@type': 'Organization', name: p.autor },
    publisher: organizationRef,
    mainEntityOfPage: url,
    url,
  }

  return (
    <PageShell>
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Início', url: siteConfig.url },
          { name: 'Conteúdo', url: `${siteConfig.url}/conteudo` },
          { name: p.titulo, url },
        ])}
      />

      <Section>
        <article className="mx-auto max-w-prose">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge tone="brand">{p.categoria}</Badge>
            {/* Frescor (GEO): data visível + schema */}
            <time className="text-xs text-mute" dateTime={p.dataAtualizacao}>
              Atualizado em {formatDate(p.dataAtualizacao)}
            </time>
          </div>
          <h1 className="font-display text-display text-paper-pure">{p.titulo}</h1>
          <p className="mt-2 text-sm text-mute">Por {p.autor}</p>

          <div className="mt-8">
            <AnswerBlock>{p.resumo}</AnswerBlock>
          </div>

          <div className="prose-sc mt-8 space-y-5">
            {p.body && p.body.length > 0 ? (
              <PortableBody value={p.body} />
            ) : (
              p.corpo?.map((bloco, i) => {
                if (bloco.tipo === 'h2')
                  return (
                    <h2 key={i} className="font-display text-heading text-paper-pure">
                      {bloco.texto}
                    </h2>
                  )
                if (bloco.tipo === 'h3')
                  return (
                    <h3 key={i} className="font-display text-lg font-semibold text-paper">
                      {bloco.texto}
                    </h3>
                  )
                if (bloco.tipo === 'ul' || bloco.tipo === 'ol') {
                  const Tag = bloco.tipo
                  return (
                    <Tag
                      key={i}
                      {...(bloco.tipo === 'ol' && bloco.inicio ? { start: bloco.inicio } : {})}
                      className={bloco.tipo === 'ul' ? 'list-disc space-y-1 pl-5' : 'list-decimal space-y-2 pl-5'}
                    >
                      {bloco.itens.map((it) => (
                        <li key={it}>
                          <Inline t={it} />
                        </li>
                      ))}
                    </Tag>
                  )
                }
                if (bloco.tipo === 'tabela')
                  return (
                    <div key={i} className="overflow-x-auto">
                      <table className="min-w-[40rem] border-collapse text-left text-sm">
                        <thead>
                          <tr>
                            {bloco.cabecalho.map((c) => (
                              <th key={c} scope="col" className="border-b border-paper/20 px-3 py-2 font-semibold text-paper">
                                {c}
                              </th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {bloco.linhas.map((linha) => (
                            <tr key={linha[0]} className="align-top">
                              {linha.map((cel, j) =>
                                j === 0 ? (
                                  <th key={j} scope="row" className="border-b border-paper/10 px-3 py-2 font-semibold text-paper">
                                    {cel}
                                  </th>
                                ) : (
                                  <td key={j} className="border-b border-paper/10 px-3 py-2">
                                    {cel}
                                  </td>
                                ),
                              )}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )
                if (bloco.tipo === 'nota')
                  return (
                    <p key={i} className="border-t border-paper/10 pt-5 text-sm italic text-mute">
                      <Inline t={bloco.texto} />
                    </p>
                  )
                if (bloco.tipo === 'cta')
                  return (
                    <p key={i} className="py-2">
                      <Button href={bloco.href} size="lg">
                        {bloco.texto}
                      </Button>
                    </p>
                  )
                return (
                  <p key={i}>
                    <Inline t={bloco.texto} />
                  </p>
                )
              })
            )}
          </div>
        </article>
      </Section>

      {p.faq && p.faq.length > 0 && <FAQ items={p.faq} />}

      <Section tone="card">
        <div className="mx-auto max-w-2xl">
          <NewsletterForm />
        </div>
        <p className="mt-8 text-center text-sm text-mute">
          <Link href="/conteudo" className="hover:text-paper">
            ← Voltar para o blog
          </Link>
        </p>
      </Section>
    </PageShell>
  )
}
