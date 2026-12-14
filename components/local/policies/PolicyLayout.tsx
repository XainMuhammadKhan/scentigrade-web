'use client'

import type { ReactNode } from 'react'
import { House } from '../../global/layout'
import { PageHeader } from '../../global/ui'

type PolicyLayoutProps = {
  kicker: string
  title: string
  lead: string
  children: ReactNode
}

export function PolicyLayout({ kicker, title, lead, children }: PolicyLayoutProps) {
  return (
    <House>
      {() => (
        <section className="page-shell narrow-shell policy-shell">
          <PageHeader kicker={kicker} title={title} lead={lead} />
          {children}
        </section>
      )}
    </House>
  )
}
