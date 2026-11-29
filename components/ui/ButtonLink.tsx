import Link from 'next/link'
import type { ReactNode } from 'react'

type ButtonLinkProps = {
  href: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
}

export function ButtonLink({ href, children, variant = 'primary' }: ButtonLinkProps) {
  const styles = {
    primary: 'bg-teal text-white hover:bg-teal hover:text-ink-dark',
    secondary: 'bg-ink text-white hover:bg-[#333333]',
    ghost: 'border border-ink/20 bg-white text-ink hover:border-ink/40'
  }

  return (
    <Link
      className={`inline-flex min-h-11 items-center justify-center rounded-md px-4 py-2 text-sm font-normal transition ${styles[variant]}`}
      href={href}
    >
      {children}
    </Link>
  )
}
