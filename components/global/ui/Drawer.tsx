'use client'

import { useEffect, useRef, type ReactNode } from 'react'

type DrawerProps = {
  open: boolean
  onClose: () => void
  title: string
  ariaLabel?: string
  variant: 'menu' | 'search' | 'bag'
  closeIcon?: ReactNode
  children: ReactNode
}

export function Drawer({
  open,
  onClose,
  title,
  ariaLabel,
  variant,
  closeIcon = '×',
  children,
}: DrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!open || !dialog) return
    if (!dialog.open) dialog.showModal()
    document.body.style.overflow = 'hidden'
    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = ''
    }
  }, [open])

  if (!open) return null

  return (
    <dialog
      ref={dialogRef}
      onCancel={e => {
        e.preventDefault()
        onClose()
      }}
      onClick={e => {
        if (e.target === dialogRef.current) onClose()
      }}
      className={`panel panel-${variant}`}
      aria-label={ariaLabel ?? title}
    >
      <div className="panel-body">
        <div className="panel-head">
          <span>{title}</span>
          <button type="button" aria-label={`Close ${ariaLabel ?? title}`} onClick={onClose}>
            {closeIcon}
          </button>
        </div>
        {children}
      </div>
    </dialog>
  )
}
