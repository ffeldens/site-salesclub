import type { Metadata } from 'next'
import Image from 'next/image'
import { buildMetadata } from '@/lib/seo'
import { siteConfig } from '@/lib/site'
import { PageShell } from '@/components/PageShell'
import { JsonLd, breadcrumbJsonLd } from '@/components/JsonLd'
import { Section } from '@/components/ui/Section'
import { BuyButton } from './BuyButton'

const BUY_URL = 'https://pay.hub.la/27guXKAP0yW9G4gyxBkZ'

export const metadata: Metadata = buildMetadata({
  title: 'Formação Sales Pro',
  description:
    'Formação online de 12 meses para profissionais de vendas: método para vender com previsibilidade, aplicado no seu funil real. 12x de R$ 199,17 sem juros ou R$ 2.390 à vista.',
  path: '/sales-pro',
})

const PORQUE = [
  { t: 'Evolução gradual', d: 'Ganho técnico e prático ao final de cada mês, sem esperar a conclusão.' },
  { t: 'Módulos independentes', d: 'Use as técnicas de negociação sem depender do módulo de prospecção.' },
  { t: 'Seu funil como estudo', d: 'Nada de cenários hipotéticos: você pratica com os seus próprios leads.' },
  { t: 'Cabe na agenda', d: 'O conteúdo vira ferramenta de trabalho, não mais uma tarefa.' },
]

const PARA_QUEM = [
  { t: 'Vendedor e Key Account', d: 'Venda consultiva, negociação, fechamento, follow-up e gestão de carteira.' },
  { t: 'SDR e BDR', d: 'Prospecção, qualificação, cadências e o primeiro contato que abre porta.' },
  { t: 'Líder comercial', d: 'Gestão de time, métricas, coaching e cultura de performance.' },
]

const MOMENTOS = [
  { n: '01', t: 'Aula magna', d: 'Um mentor convidado estabelece o padrão de mercado do tema.' },
  { n: '02', t: 'Aula técnica', d: 'Processo, scripts e o passo a passo para executar.' },
  { n: '03', t: 'Treinamento', d: 'Roleplay em ambiente seguro, com feedback antes do cliente real.' },
  { n: '04', t: 'Clínica', d: 'Avaliação, correção de rota e certificação do módulo.' },
]

const TRIMESTRES = [
  {
    label: '1º trimestre',
    mods: [
      ['Jan · Mentalidade', 'Mindset de Tração'],
      ['Fev · Processo', 'Pipeline e Rotina'],
      ['Mar · Investigação', 'Diagnóstico e Conexão'],
    ],
  },
  {
    label: '2º trimestre',
    mods: [
      ['Abr · Abertura', 'Prospecção Consultiva'],
      ['Mai · Apresentação', 'Pitch e Storytelling'],
      ['Jun · Conversão', 'Negociação e Fechamento'],
    ],
  },
  {
    label: '3º trimestre',
    mods: [
      ['Jul · Manutenção', 'Follow-up e Recorrência'],
      ['Ago · Comportamento', 'Neurociência em Vendas'],
      ['Set · Análise', 'Indicadores e Performance'],
    ],
  },
  {
    label: '4º trimestre',
    mods: [
      ['Out · Ferramentas', 'CRM, Execução e IA'],
      ['Nov · Soft Skills', 'Comunicação e Alinhamento'],
      ['Dez · Cultura', 'Cliente no Centro'],
    ],
  },
]

const MENTORES = [
  { slug: 'luiz-paulo-teixeira', nome: 'Luiz Paulo Teixeira', papel: 'CEO do Sales Club', bio: '20+ anos em educação executiva e estratégia empresarial.' },
  { slug: 'felipe-feldens', nome: 'Felipe Feldens', papel: 'COO do Sales Club', bio: 'Estratégia, inovação e IA aplicada aos negócios.' },
  { slug: 'raphael-lassance', nome: 'Raphael Lassance', papel: 'Sócio do Sales Club', bio: 'CEO do Growth Team, com 27 anos de mercado.' },
  { slug: 'viviane-machado', nome: 'Viviane Machado', papel: 'Enablement', bio: '10+ anos em Treinamento e Desenvolvimento.' },
]

const DEPOIMENTOS = [
  { id: 'E_XapedTjB0', nome: 'Visa Limited', texto: '“Foi como sair da caixinha preta do avião: comecei a enxergar o que eu não via. Hoje a empresa está muito mais fluida e estruturada.”' },
  { id: 'Ttr2MBBX3rU', nome: 'JC Decor', texto: '“Criamos a cultura do estudo: todos os dias o time assiste às aulas da universidade.”' },
  { id: 'esy3bN8wcnw', nome: 'Grupo Forte', texto: '“A metodologia abrange mais que a venda. Trouxemos toda a equipe e a liderança.”' },
]

const INCLUI = [
  '12 módulos mensais',
  '4 encontros por módulo',
  'Aulas gravadas na plataforma',
  'Mentores executivos do Sales Club e convidados',
  'Login individual na Universidade Sales Club',
]

const FAQS = [
  { q: 'Como acompanho as aulas?', a: 'Os encontros acontecem ao vivo pelo Zoom e as aulas ficam gravadas na Universidade Sales Club. Para a certificação do módulo, há uma janela de 96 horas para assistir e validar a presença.' },
  { q: 'Cabe na minha rotina?', a: 'A metodologia foi desenhada para ser aplicada durante o seu trabalho, transformando as atividades do dia a dia em treino prático.' },
  { q: 'Em quanto tempo vejo resultado?', a: 'A aplicação é imediata. Cada módulo gera um ganho independente no mês, e o ciclo anual transforma esses ganhos em consistência.' },
  { q: 'Serve para quem está começando?', a: 'Sim. Atende desde quem quer iniciar a carreira com processos de elite até profissionais experientes que buscam refinamento técnico.' },
  { q: 'Preciso que a minha empresa contrate?', a: 'Não. A matrícula é individual e você tem o seu próprio login.' },
]

const STATS = [
  ['800+', 'empresas atendidas'],
  ['50 mil', 'profissionais formados'],
  ['10 anos', 'de ecossistema'],
  ['300+', 'métodos validados'],
]

const tag =
  'inline-block rounded-full bg-brand/20 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-brand-vivid'
const h2 = 'mb-7 mt-4 font-display text-display text-paper'
const card = 'rounded-card border border-subtle bg-ink-card p-6'

export default function SalesProPage() {
  return (
    <PageShell whatsappMessage="Olá! Quero saber mais sobre a Formação Sales Pro.">
      <JsonLd
        data={breadcrumbJsonLd([
          { name: 'Início', url: siteConfig.url },
          { name: 'Formação Sales Pro', url: `${siteConfig.url}/sales-pro` },
        ])}
      />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Course',
          name: 'Formação Sales Pro',
          description: 'Formação online de 12 meses para profissionais de vendas.',
          url: `${siteConfig.url}/sales-pro`,
          provider: { '@type': 'Organization', name: siteConfig.name, url: siteConfig.url },
          offers: {
            '@type': 'Offer',
            price: '2390',
            priceCurrency: 'BRL',
            url: BUY_URL,
            availability: 'https://schema.org/InStock',
          },
        }}
      />

      {/* Hero */}
      <section className="bg-[radial-gradient(ellipse_at_top,#2a0808,#0C0C0C_65%)] py-20 sm:py-24">
        <div className="container-content">
          <span className={tag}>Formação Sales Pro · individual</span>
          <h1 className="my-5 max-w-[880px] font-display text-display-lg text-paper">
            Método para vender com previsibilidade, aplicado no seu funil real
          </h1>
          <p className="mb-8 max-w-[680px] text-lg text-paper/80">
            12 meses de formação online, ao vivo e gravada, para transformar técnica isolada em
            comportamento padrão de alta performance.
          </p>
          <div className="mb-7 flex flex-wrap gap-2.5">
            {['12 meses', 'Online híbrido: Zoom ao vivo + gravações'].map((p) => (
              <span key={p} className="rounded-full border border-subtle px-3.5 py-1.5 text-xs font-bold uppercase text-paper">
                {p}
              </span>
            ))}
          </div>
          <BuyButton href={BUY_URL} size="lg" className="max-sm:w-full">
            Quero minha vaga
          </BuyButton>
          <p className="mt-5 text-[15px] text-paper/80">12x de R$ 199,17 sem juros</p>
        </div>
      </section>

      {/* Números */}
      <div className="container-content grid grid-cols-2 gap-5 py-8 text-center text-sm text-paper/70 sm:grid-cols-4">
        {STATS.map(([n, l]) => (
          <div key={l}>
            <b className="block text-4xl font-extrabold text-brand-vivid">{n}</b>
            {l}
          </div>
        ))}
      </div>

      {/* Por que */}
      <Section tone="card">
        <span className={tag}>Por que Sales Pro</span>
        <h2 className={h2}>Você aplica enquanto aprende</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {PORQUE.map((c) => (
            <div key={c.t} className={card}>
              <span aria-hidden className="mb-2 block text-2xl font-extrabold text-brand-vivid">✓</span>
              <h3 className="mb-2 text-lg font-bold text-paper">{c.t}</h3>
              <p className="text-[15px] text-paper/70">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Para quem */}
      <Section>
        <span className={tag}>Para quem é</span>
        <h2 className={h2}>Feito para quem está na venda</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {PARA_QUEM.map((c) => (
            <div key={c.t} className={card}>
              <h3 className="mb-2 text-lg font-bold text-paper">{c.t}</h3>
              <p className="text-[15px] text-paper/70">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Na prática */}
      <Section tone="card">
        <span className={tag}>Na prática</span>
        <h2 className={h2}>Quatro momentos em cada módulo</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MOMENTOS.map((c) => (
            <div key={c.n} className={card}>
              <span className="mb-2.5 block text-xs font-extrabold uppercase tracking-widest text-brand-vivid">{c.n}</span>
              <h3 className="mb-2 text-lg font-bold text-paper">{c.t}</h3>
              <p className="text-[15px] text-paper/70">{c.d}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Conteúdo */}
      <Section id="conteudo">
        <span className={tag}>Conteúdo</span>
        <h2 className={h2}>Arquitetura de formação anual</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TRIMESTRES.map((q) => (
            <div key={q.label} className={card}>
              <span className="mb-2.5 block text-xs font-extrabold uppercase tracking-widest text-brand-vivid">{q.label}</span>
              {q.mods.map(([mes, nome]) => (
                <div key={nome} className="border-t border-subtle py-3 font-bold text-paper">
                  <small className="block font-medium text-paper/50">{mes}</small>
                  {nome}
                </div>
              ))}
            </div>
          ))}
        </div>
      </Section>

      {/* Quem ensina */}
      <Section tone="card">
        <span className={tag}>Quem ensina</span>
        <h2 className={h2}>Condução pedagógica e mentoria de elite</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {MENTORES.map((m) => (
            <div key={m.slug} className={`${card} overflow-hidden !p-0`}>
              <div className="relative aspect-[4/5] w-full">
                <Image
                  src={`/images/mentores/${m.slug}.webp`}
                  alt={m.nome}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-top"
                />
              </div>
              <div className="p-5">
                <span className="mb-2.5 block text-xs font-extrabold uppercase tracking-widest text-brand-vivid">{m.papel}</span>
                <h3 className="mb-2 text-lg font-bold text-paper">{m.nome}</h3>
                <p className="text-[15px] text-paper/70">{m.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Depoimentos */}
      <Section>
        <span className={tag}>Depoimentos</span>
        <h2 className={h2}>Quem vive o método Sales Club</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {DEPOIMENTOS.map((d) => (
            <a
              key={d.id}
              href={`https://www.youtube.com/watch?v=${d.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className={`${card} block overflow-hidden !p-0 transition-colors hover:border-brand`}
            >
              <div className="relative aspect-video w-full">
                <Image
                  src={`https://i.ytimg.com/vi/${d.id}/hqdefault.jpg`}
                  alt={`Depoimento de ${d.nome}`}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5">
                <h3 className="mb-2 text-lg font-bold text-paper">{d.nome}</h3>
                <p className="text-[15px] text-paper/70">{d.texto}</p>
              </div>
            </a>
          ))}
        </div>
      </Section>

      {/* Transparência */}
      <Section tone="card">
        <span className={tag}>Transparência</span>
        <h2 className={h2}>O Sales Pro acelera quem executa</h2>
        <p className="max-w-[680px] text-lg text-paper/80">
          Não vendemos por você, não gerenciamos o seu funil por você e não existe retorno sem
          execução. Se você não estiver disposto a aplicar no funil real, esta formação não é para
          você.
        </p>
      </Section>

      {/* Investimento */}
      <Section id="investimento">
        <span className={tag}>Investimento</span>
        <h2 className={h2}>Um ano de formação</h2>
        <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_.9fr]">
          <ul className="grid gap-3">
            {INCLUI.map((i) => (
              <li key={i} className="flex gap-3 text-paper">
                <span aria-hidden className="font-extrabold text-brand-vivid">✓</span>
                {i}
              </li>
            ))}
          </ul>
          <div className="rounded-2xl border border-brand-vivid/45 bg-ink-card p-7 text-center sm:p-9">
            <span className="mb-2.5 block text-xs font-extrabold uppercase tracking-widest text-brand-vivid">Formação completa</span>
            <p className="m-0 text-paper/80">12x de</p>
            <strong className="my-1.5 block whitespace-nowrap font-display text-[clamp(36px,5vw,52px)] font-extrabold text-paper">
              R$ 199,17
            </strong>
            <p className="mb-5 text-paper/80">sem juros, ou R$ 2.390 à vista</p>
            <BuyButton href={BUY_URL} size="lg" className="w-full">
              Quero minha vaga
            </BuyButton>
            <small className="mt-3.5 block text-paper/50">
              Pagamento único pelo ano inteiro, sem taxa de matrícula.
            </small>
          </div>
        </div>
      </Section>

      {/* FAQ */}
      <Section tone="card">
        <span className={tag}>Dúvidas</span>
        <h2 className={h2}>Perguntas frequentes</h2>
        <div>
          {FAQS.map((f) => (
            <details key={f.q} className="border-b border-subtle py-4">
              <summary className="cursor-pointer font-bold text-paper">{f.q}</summary>
              <p className="mt-2.5 max-w-[760px] text-paper/70">{f.a}</p>
            </details>
          ))}
        </div>
      </Section>

      {/* Fechamento */}
      <Section>
        <div className="text-center">
          <h2 className="mb-7 font-display text-display text-paper">Pronto para virar referência em vendas?</h2>
          <BuyButton href={BUY_URL} size="lg">
            Quero minha vaga
          </BuyButton>
          <p className="mt-5 text-[15px] text-paper/80">
            Vai treinar um time?{' '}
            <a href="/universidade" className="underline">
              Conheça a Universidade Sales Club
            </a>
            .
          </p>
        </div>
      </Section>
    </PageShell>
  )
}
