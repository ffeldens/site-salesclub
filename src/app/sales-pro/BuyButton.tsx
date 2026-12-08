'use client'

import { Button } from '@/components/ui/Button'
import { track } from '@/lib/analytics'

type Props = {
  href: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
  children: React.ReactNode
}

/** CTA de compra da Formação Sales Pro: dispara InitiateCheckout (Meta) / begin_checkout (GTM). */
export function BuyButton({ href, ...props }: Props) {
  return (
    <Button
      {...props}
      href={href}
      onClick={() =>
        track('begin_checkout', {
          value: 2390,
          currency: 'BRL',
          content_name: 'Formação Sales Pro',
        })
      }
    />
  )
}
