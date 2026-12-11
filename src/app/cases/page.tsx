import type { Metadata } from 'next'
import Link from 'next/link'
import { buildMetadata } from '@/lib/seo'
import { PageShell } from '@/components/PageShell'
import { HeroInstitucional } from '@/components/blocks/HeroInstitucional'
import { LogosProvaSocial } from '@/components/blocks/LogosProvaSocial'
import { Stats } from '@/components/blocks/Stats'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Card } from '@/components/ui/Card'
import { VideoDepoimentos } from '@/components/blocks/VideoDepoimentos'
import { CTASection } from '@/components/blocks/CTASection'
import { getClienteLogos, getStats } from '@/lib/content'
import { getVideoDepoimentos } from '@/content/depoimentos-video'
import { getCases } from '@/content/cases'
import { Badge } from '@/components/ui/Badge'

export const metadata: Metadata = buildMetadata({
  title: 'Cases e resultados',
  description:
    'Cases nomeados de clientes do Sales Club (Mave, Vetlog e Soldiers Nutrition), com o que foi feito e o resultado de cada um.',
  path: '/cases',
})

export default async function CasesPage() {
  const cases = await getCases()
  return (
    <PageShell>
      <HeroInstitucional
        eyebrow="Cases"
        title="Resultados de clientes do Sales Club, com nome e número"
        subtitle="Três empresas, três contextos: uma que montou um time de inside sales próprio, uma que virou a lógica do atendimento de ativo e uma que cresceu dentro da comunidade ELITE. Cada case informa o que foi feito, o que foi medido e o que ainda não sabemos."
        primaryCta={{ label: 'Quero resultados assim', href: '/contato' }}
      />

      <Stats stats={getStats()} />

      <Section tone="card">
        <SectionHeading eyebrow="Histórias" title="Cases de clientes" description="Atualizado em 11 de dezembro de 2026." />
        <div className="grid gap-6 lg:grid-cols-3">
          {cases.map((c) => (
            <Card key={c.slug} as="article" className="flex flex-col bg-ink">
              <div className="flex flex-wrap items-center gap-2">
                <Badge tone="brand">{c.programa}</Badge>
              </div>
              <h3 className="mt-4 font-display text-heading text-paper-pure">
                <Link href={`/cases/${c.slug}`} className="hover:text-brand-vivid">
                  {c.empresa}
                </Link>
              </h3>
              <p className="text-xs text-mute">{c.setor}</p>
              <p className="mt-3 text-sm text-paper/60">
                <span className="font-medium text-paper/80">Desafio:</span> {c.desafioCard}
              </p>
              <p className="mt-2 text-sm text-paper/80">
                <span className="font-medium text-brand-vivid">Resultado:</span> {c.resultadoCard}
              </p>
              <p className="mt-auto pt-4 text-sm">
                <Link href={`/cases/${c.slug}`} className="text-brand-vivid underline underline-offset-2 hover:text-paper">
                  Ler o case de {c.empresa}
                </Link>
              </p>
            </Card>
          ))}
        </div>
      </Section>

      <LogosProvaSocial logos={getClienteLogos()} />

      <VideoDepoimentos
        eyebrow="Na voz de quem viveu"
        title="Depoimentos em vídeo"
        description="Empresas de diferentes segmentos contam o que mudou depois de viver o Sales Strategy."
        videos={getVideoDepoimentos()}
        tone="card"
      />

      <CTASection
        title="A próxima história de resultado pode ser a sua"
        description="Converse com um especialista e descubra como estruturar a sua máquina de vendas."
        primaryCta={{ label: 'Falar com especialista', href: '/contato' }}
      />
    </PageShell>
  )
}
