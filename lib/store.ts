'use client'

import { useEffect, useState } from 'react'
import { products, type Product } from './products'

export type UserAccount = {
  firstName: string
  lastName: string
  email: string
  phone?: string
  createdAt: string
  address?: {
    line1: string
    city: string
    country: string
  }
}

export type OrderRecord = {
  id: string
  date: string
  status: 'Confirmed' | 'Prepared at Atelier' | 'Dispatched' | 'In Transit' | 'Delivered'
  items: { slug: string; name: string; price: number; quantity: number }[]
  total: number
  city: string
  courier: string
  trackingCode: string
}

const WISHLIST_KEY = 'scentigrade-wishlist'
const USER_KEY = 'scentigrade-user'
const USERS_DB_KEY = 'scentigrade-users-db'

export const sampleOrders: OrderRecord[] = [
  {
    id: 'SC-3808',
    date: 'December 10, 2026',
    status: 'In Transit',
    items: [
      { slug: 'nocturne-oud', name: 'Nocturne Oud', price: 188, quantity: 1 },
      { slug: 'velvet-ember', name: 'Velvet Ember', price: 148, quantity: 1 },
    ],
    total: 336,
    city: 'Lahore',
    courier: 'Scentigrade° Express Courier',
    trackingCode: 'SCG-PK-904821',
  },
  {
    id: 'SC-3742',
    date: 'November 24, 2026',
    status: 'Delivered',
    items: [{ slug: 'neroli-veil', name: 'Neroli Veil', price: 142, quantity: 1 }],
    total: 142,
    city: 'Karachi',
    courier: 'Scentigrade° Express Courier',
    trackingCode: 'SCG-PK-881204',
  },
]

function dispatchStoreEvent(name: string) {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(name))
  }
}

export function readWishlistSlugs(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = JSON.parse(localStorage.getItem(WISHLIST_KEY) ?? '[]')
    return Array.isArray(raw) ? raw.filter((x): x is string => typeof x === 'string') : []
  } catch {
    return []
  }
}

export function toggleWishlistSlug(slug: string): string[] {
  const current = readWishlistSlugs()
  const next = current.includes(slug) ? current.filter(s => s !== slug) : [...current, slug]
  try {
    localStorage.setItem(WISHLIST_KEY, JSON.stringify(next))
  } catch {
    /* ignore private mode errors */
  }
  dispatchStoreEvent('scentigrade:wishlist')
  return next
}

export function useWishlist() {
  const [slugs, setSlugs] = useState<string[]>([])

  useEffect(() => {
    setSlugs(readWishlistSlugs())
    const sync = () => setSlugs(readWishlistSlugs())
    window.addEventListener('scentigrade:wishlist', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('scentigrade:wishlist', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const items: Product[] = slugs
    .map(s => products.find(p => p.slug === s))
    .filter((p): p is Product => Boolean(p))

  return {
    slugs,
    items,
    has: (slug: string) => slugs.includes(slug),
    toggle: (slug: string) => setSlugs(toggleWishlistSlug(slug)),
  }
}

export function readCurrentUser(): UserAccount | null {
  if (typeof window === 'undefined') return null
  try {
    const raw = localStorage.getItem(USER_KEY)
    return raw ? (JSON.parse(raw) as UserAccount) : null
  } catch {
    return null
  }
}

export function useAuth() {
  const [user, setUser] = useState<UserAccount | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    setUser(readCurrentUser())
    setLoaded(true)
    const sync = () => setUser(readCurrentUser())
    window.addEventListener('scentigrade:auth', sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener('scentigrade:auth', sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  function login(email: string, password: string): { ok: boolean; error?: string } {
    const cleanEmail = email.trim().toLowerCase()
    if (!cleanEmail || !password) return { ok: false, error: 'Please enter both your email and password.' }
    try {
      const db: Record<string, UserAccount & { password: string }> = JSON.parse(localStorage.getItem(USERS_DB_KEY) ?? '{}')
      const existing = db[cleanEmail]
      if (existing && existing.password !== password) {
        return { ok: false, error: 'Incorrect password. Please try again or reset your password.' }
      }
      const account: UserAccount = existing
        ? {
            firstName: existing.firstName,
            lastName: existing.lastName,
            email: existing.email,
            phone: existing.phone,
            createdAt: existing.createdAt,
            address: existing.address,
          }
        : {
            firstName: cleanEmail.split('@')[0].replace(/[._-]/g, ' '),
            lastName: '',
            email: cleanEmail,
            createdAt: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
          }
      localStorage.setItem(USER_KEY, JSON.stringify(account))
      setUser(account)
      dispatchStoreEvent('scentigrade:auth')
      return { ok: true }
    } catch {
      return { ok: false, error: 'Unable to sign in right now.' }
    }
  }

  function signup(input: {
    firstName: string
    lastName: string
    email: string
    phone?: string
    password: string
  }): { ok: boolean; error?: string } {
    const cleanEmail = input.email.trim().toLowerCase()
    if (!input.firstName.trim() || !cleanEmail || input.password.length < 6) {
      return { ok: false, error: 'Please complete all required fields (password must be at least 6 characters).' }
    }
    try {
      const db: Record<string, UserAccount & { password: string }> = JSON.parse(localStorage.getItem(USERS_DB_KEY) ?? '{}')
      const account: UserAccount = {
        firstName: input.firstName.trim(),
        lastName: input.lastName.trim(),
        email: cleanEmail,
        phone: input.phone?.trim() || undefined,
        createdAt: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' }),
      }
      db[cleanEmail] = { ...account, password: input.password }
      localStorage.setItem(USERS_DB_KEY, JSON.stringify(db))
      localStorage.setItem(USER_KEY, JSON.stringify(account))
      setUser(account)
      dispatchStoreEvent('scentigrade:auth')
      return { ok: true }
    } catch {
      return { ok: false, error: 'Unable to create account right now.' }
    }
  }

  function logout() {
    try {
      localStorage.removeItem(USER_KEY)
    } catch {
      /* ignore */
    }
    setUser(null)
    dispatchStoreEvent('scentigrade:auth')
  }

  return { user, loaded, login, signup, logout }
}
