import type { ReactNode } from 'react'

export function StatusBanner({
  tone,
  children,
}: {
  tone: 'success' | 'error'
  children: ReactNode
}) {
  return <div className={`form-status ${tone}`}>{children}</div>
}

export function EmptyState({
  message,
  children,
}: {
  message: string
  children?: ReactNode
}) {
  return (
    <div className="empty-state-box">
      <p>{message}</p>
      {children}
    </div>
  )
}
