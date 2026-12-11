import Link from 'next/link'

/** Negrito inline simples (**texto**) nos blocos dos seeds. */
export function Bold({ t }: { t: string }) {
  return (
    <>
      {t.split(/\*\*(.+?)\*\*/g).map((part, i) =>
        i % 2 === 1 ? <strong key={i} className="text-paper">{part}</strong> : part,
      )}
    </>
  )
}

/** Negrito e links inline ([texto](url)) nos blocos dos seeds. */
export function Inline({ t }: { t: string }) {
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

/** Remove a marcação inline (links e negrito), para JSON-LD e texto simples. */
export function plainInline(t: string): string {
  return t.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').replace(/\*\*(.+?)\*\*/g, '$1')
}
