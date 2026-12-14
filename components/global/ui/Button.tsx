'use client'

import Link from 'next/link'
import type { ButtonHTMLAttributes, ComponentProps, ReactNode } from 'react'

export type ButtonVariant = 'solid' | 'text' | 'inline' | 'icon' | 'pill'

const variantClass: Record<ButtonVariant, string> = {
  solid: 'solid',
  text: 'text-link',
  inline: 'inline-link-btn',
  icon: 'tool-icon-btn',
  pill: 'pill-link',
}

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant
  fullWidth?: boolean
}

export function Button({
  variant = 'solid',
  fullWidth = false,
  className = '',
  type = 'button',
  ...props
}: ButtonProps) {
  const classes = [variantClass[variant], fullWidth ? 'full-btn' : '', className].filter(Boolean).join(' ')
  return <button type={type} className={classes} {...props} />
}

type ButtonLinkProps = ComponentProps<typeof Link> & {
  variant?: 'solid' | 'text' | 'gold' | 'pill' | 'icon'
  active?: boolean
  children: ReactNode
}

const linkVariantClass: Record<NonNullable<ButtonLinkProps['variant']>, string> = {
  solid: 'solid',
  text: 'text-link',
  gold: 'gold-link',
  pill: 'pill-link',
  icon: 'tool-icon-link',
}

export function ButtonLink({
  variant = 'solid',
  active = false,
  className = '',
  ...props
}: ButtonLinkProps) {
  const classes = [linkVariantClass[variant], active ? 'is-active' : '', className].filter(Boolean).join(' ')
  return <Link className={classes} {...props} />
}
