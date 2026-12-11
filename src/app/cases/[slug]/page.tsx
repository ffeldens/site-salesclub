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
import { CTASection } from '@/components/blocks/CTASection'
import { BlocosRenderer } from '@/components/BlocosRenderer'
import { formatDate } from '@/lib/format'
import { getCase, getCases } from '@/content/cases'

export const revalidate = 60

export async function generateStaticParams() {
  return (await getCases()).map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const c = await getCase(slug)
  if (!c) return buildMetadata({ title: 'Case não encontrado', noindex: true })
  return buildMetadata({ title: c.metaTitle, description: c.metaDescription, path: `/cases/${c.slug}` })
}

export default async function CasePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const c = await getCase(slug)
  if (!c) notFound()

  const url = `${siteConfig.url}/cases/${c.slug}`
  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: c.titulo,
    description: c.resumo,
    datePublished: c.dataPublicacao,
    dateModified: c.dataAtualizacao,
    author: organizationRef,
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
          { name: 'Cases', url: `${siteConfig.url}/cases` },
          { name: c.titulo, url },
        ])}
      />

      <Section>
        <article className="mx-auto max-w-prose">
          <div className="mb-4 flex flex-wrap items-center gap-3">
            <Badge tone="brand">{c.programa}</Badge>
            {/* Frescor (GEO): data visível + schema */}
            <time className="text-xs text-mute" dateTime={c.dataAtualizacao}>
              Atualizado em {formatDate(c.dataAtualizacao)}
            </time>
          </div>
          <h1 className="font-display text-display text-paper-pure">{c.titulo}</h1>
          <p className="mt-2 text-sm text-mute">
            {c.setor} · {c.regiao}
          </p>

          <div className="mt-8">
            <AnswerBlock>{c.resumo}</AnswerBlock>
          </div>

          <div className="prose-sc mt-8 space-y-5">
            <BlocosRenderer blocos={c.corpo} />
          </div>
        </article>
      </Section>

      <FAQ items={c.faq} />

      <CTASection
        title={c.cta.titulo}
        description={c.cta.descricao}
        primaryCta={{ label: c.cta.label, href: c.cta.href }}
      />

      <p className="pb-12 text-center text-sm text-mute">
        <Link href="/cases" className="hover:text-paper">
          ← Ver todos os cases
        </Link>
      </p>
    </PageShell>
  )
}
