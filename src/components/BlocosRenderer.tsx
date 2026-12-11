import { Button } from '@/components/ui/Button'
import { Inline } from '@/components/RichText'
import type { Bloco } from '@/content/conteudo'

/** Renderiza os blocos simples dos seeds (artigos e cases). */
export function BlocosRenderer({ blocos }: { blocos: Bloco[] }) {
  return (
    <>
      {blocos.map((bloco, i) => {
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
      })}
    </>
  )
}
