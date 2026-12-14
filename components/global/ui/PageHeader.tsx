import type { ReactNode } from 'react'

type PageHeaderProps = {
  kicker: string
  title: string
  lead?: ReactNode
  action?: ReactNode
}

export function PageHeader({ kicker, title, lead, action }: PageHeaderProps) {
  return (
    <div className={action ? 'page-header page-header-row' : 'page-header'}>
      <div>
        <p className="kicker">{kicker}</p>
        <h1>{title}</h1>
        {lead && <p className="page-lead">{lead}</p>}
      </div>
      {action}
    </div>
  )
}
