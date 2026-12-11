import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { buildMetadata, organizationRef } from '@/lib/seo'
import { siteConfig } from '@/lib/site'
import { PageShell } from '@/components/PageShell'
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd'
import { HeroInstitucional } from '@/components/blocks/HeroInstitucional'
import { Section, SectionHeading } from '@/components/ui/Section'
import { Card } from '@/components/ui/Card'
import { Mentores } from '@/components/blocks/Mentores'
import { Beneficios } from '@/components/blocks/Beneficios'
import { ParaQuem } from '@/components/blocks/ParaQuem'
import { FAQ } from '@/components/blocks/FAQ'
import { AnswerBlock } from '@/components/blocks/AnswerBlock'
import { FormLead } from '@/components/blocks/FormLead'
import { BadgeDREG } from '@/components/BadgeDREG'
import { ResultadoDREG } from '@/components/blocks/ResultadoDREG'
import { DiagnosticoTool } from '@/components/blocks/DiagnosticoTool'
import { Inline } from '@/components/RichText'
import { getServico, getServicos } from '@/content/servicos'

export function generateStaticParams() {
  return getServicos().map((s) => ({ slug: s.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const s = getServico(slug)
  if (!s) return buildMetadata({ title: 'Serviço não encontrado', noindex: true })
  return buildMetadata({ title: s.titulo, description: s.resumo, path: `/servicos/${s.slug}` })
}

export default async function ServicoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const s = getServico(slug)
  if (!s) notFound()

  const url = `${siteConfig.url}/servicos/${s.slug}`
  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: s.titulo,
    serviceType:
      s.tipo === 'implementacao'
        ? 'Implementação de operação comercial (consultoria de vendas)'
        : 'Diagnóstico gratuito de maturidade comercial',
    description: s.categoriaFrase ? `${s.resumo} ${s.categoriaFrase}` : s.resumo,
    provider: organizationRef,
    areaServed: 'BR',
    url,
  }
  const isImplementacao = s.tipo === 'implementacao'

  return (
    <PageShell whatsappMessage={`Olá! Quero saber mais sobre o serviço ${s.titulo}.`}>
      <JsonLd data={serviceJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Início', url: siteConfig.url },
          { name: 'Serviços', url: `${siteConfig.url}/servicos` },
          { name: s.titulo, url },
        ])}
      />

      <HeroInstitucional
        eyebrow={isImplementacao ? 'Serviço de implementação' : 'Ferramenta gratuita'}
        title={s.headline}
        subtitle={s.subtitulo}
        primaryCta={{ label: s.ctaLabel, href: '#cta' }}
      />

      <Section>
        <div className="max-w-3xl">
          {s.dreg && (
            <div className="mb-6">
              <BadgeDREG etapa={s.dreg === 'ciclo' ? undefined : s.dreg} ciclo={s.dreg === 'ciclo'} />
            </div>
          )}
          <AnswerBlock>{s.resumo}</AnswerBlock>
          <p className="prose-sc mt-8">{s.descricao}</p>
          {s.categoriaFrase && <p className="prose-sc mt-6 font-semibold text-paper-pure">{s.categoriaFrase}</p>}
          {s.casesDestaque && (
            <p className="prose-sc mt-6">
              <Inline t={s.casesDestaque} />
            </p>
          )}
        </div>
      </Section>

      {s.sinais && (
        <Section>
          <SectionHeading eyebrow="Diagnóstico rápido" title={s.sinais.titulo} description={s.sinais.abertura} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.sinais.itens.map((i) => (
              <Card key={i.titulo} className="bg-ink">
                <h3 className="font-display text-heading text-paper-pure">{i.titulo}</h3>
                <p className="mt-2 text-sm text-paper/70">{i.texto}</p>
              </Card>
            ))}
          </div>
          <p className="mt-8 max-w-3xl text-lg font-bold text-paper-pure">{s.sinais.fecho}</p>
        </Section>
      )}

      {s.custoOculto && (
        <Section tone="card">
          <SectionHeading eyebrow="O problema" title={s.custoOculto.titulo} description={s.custoOculto.abertura} />
          <div className="grid gap-4 sm:grid-cols-2">
            {s.custoOculto.itens.map((i) => (
              <Card key={i.titulo} className="bg-ink">
                <h3 className="font-display text-heading text-paper-pure">{i.titulo}</h3>
                <p className="mt-2 text-sm text-paper/70">{i.texto}</p>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {s.improvisoXEstrutura && (
        <Section>
          <SectionHeading eyebrow="Improviso x estrutura" title={s.improvisoXEstrutura.titulo} description={s.improvisoXEstrutura.abertura} />
          <div className="overflow-x-auto rounded-card border border-subtle">
            <table className="w-full min-w-[480px] text-left text-sm">
              <thead className="bg-paper/5 text-xs uppercase tracking-widest text-mute">
                <tr>
                  <th scope="col" className="px-4 py-3">Improviso</th>
                  <th scope="col" className="px-4 py-3 text-brand-vivid">Estrutura</th>
                </tr>
              </thead>
              <tbody>
                {s.improvisoXEstrutura.linhas.map(([a, b]) => (
                  <tr key={a} className="border-t border-subtle">
                    <td className="px-4 py-3 text-paper/70">{a}</td>
                    <td className="px-4 py-3 font-medium text-paper-pure">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-8 max-w-3xl text-lg font-bold text-paper-pure">{s.improvisoXEstrutura.fecho}</p>
        </Section>
      )}

      {s.componentes && (
        <Section tone="card">
          <SectionHeading
            eyebrow={isImplementacao ? 'O modelo' : 'O que avaliamos'}
            title={isImplementacao ? 'Os componentes da sua máquina de vendas' : 'Os 8 pilares do processo comercial'}
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {s.componentes.map((c) => (
              <Card key={c.titulo} className="bg-ink">
                <h3 className="font-display text-heading text-paper-pure">{c.titulo}</h3>
                <p className="mt-2 text-sm text-paper/70">{c.descricao}</p>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {s.slug === 'diagnostico-comercial' && <ResultadoDREG />}

      {s.fases && (
        <Section>
          <SectionHeading
            eyebrow="Como funciona"
            title={isImplementacao ? 'Da análise à operação assistida' : 'Em 3 passos simples'}
          />
          <div className="space-y-5">
            {s.fases.map((f) => (
              <Card key={f.numero} className="flex flex-col gap-3 sm:flex-row sm:gap-6">
                <span className="font-display text-5xl font-extrabold text-brand/40">
                  {String(f.numero).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="font-display text-heading text-paper-pure">{f.titulo}</h3>
                  <p className="mt-2 text-sm text-paper/70">{f.descricao}</p>
                  {f.entregas && (
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {f.entregas.map((e) => (
                        <li key={e} className="rounded-full bg-paper/5 px-3 py-1 text-xs text-paper/75 ring-1 ring-subtle">
                          {e}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {s.seisEntregas && (
        <Section tone="card">
          <SectionHeading eyebrow="Entregas" title={s.seisEntregas.titulo} description={s.seisEntregas.abertura} />
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {s.seisEntregas.itens.map((i, n) => (
              <li key={i.titulo}>
                <Card className="h-full bg-ink">
                  <span className="font-display text-3xl font-extrabold text-brand/40">{String(n + 1).padStart(2, '0')}</span>
                  <h3 className="mt-2 font-display text-heading text-paper-pure">{i.titulo}</h3>
                  <p className="mt-2 text-sm text-paper/70">{i.texto}</p>
                </Card>
              </li>
            ))}
          </ol>
        </Section>
      )}

      {s.naPratica && (
        <Section>
          <SectionHeading eyebrow="Na prática" title={s.naPratica.titulo} description={s.naPratica.abertura} />
          <div className="grid gap-4 sm:grid-cols-2">
            {s.naPratica.itens.map((i) => (
              <Card key={i.titulo} className="bg-ink">
                <h3 className="font-display text-heading text-paper-pure">{i.titulo}</h3>
                <p className="mt-2 text-sm text-paper/70">{i.texto}</p>
              </Card>
            ))}
          </div>
        </Section>
      )}

      {s.squad && <Mentores eyebrow="Quem executa" title="O squad dedicado" mentores={s.squad} />}

      <Beneficios
        eyebrow="Resultados"
        title="O que você ganha"
        items={s.beneficios.map((b) => ({ titulo: b }))}
      />

      <Section tone="card">
        <SectionHeading eyebrow="Diferenciais" title="Por que o Sales Club" />
        <ul className="grid gap-4 sm:grid-cols-2">
          {s.diferenciais.map((d) => (
            <li key={d} className="rounded-card border border-subtle bg-ink p-4 text-sm text-paper/85">
              {d}
            </li>
          ))}
        </ul>
      </Section>

      <ParaQuem title="Para quem é" segmentos={s.paraQuem} />

      <FAQ items={s.faq} />

      <Section id="cta">
        <SectionHeading
          eyebrow={isImplementacao ? 'Próximo passo' : 'Comece agora'}
          title={s.slug === 'diagnostico-comercial' ? 'Faça seu diagnóstico gratuito' : s.ctaLabel}
          description={
            s.slug === 'diagnostico-comercial'
              ? 'Responda às perguntas (escala 0 a 10) e receba na hora o score de maturidade da sua operação, pilar por pilar, com a etapa do DREG a priorizar.'
              : undefined
          }
          align="center"
        />
        {s.slug === 'diagnostico-comercial' ? (
          <DiagnosticoTool />
        ) : (
          <div className="mx-auto max-w-2xl">
            <FormLead
              source="servicos"
              produto={s.titulo}
              title=""
              ctaLabel={s.ctaLabel}
              mensagem={{ label: 'Mensagem (opcional)', placeholder: 'Conte o seu desafio comercial.' }}
            />
          </div>
        )}
      </Section>
    </PageShell>
  )
}
