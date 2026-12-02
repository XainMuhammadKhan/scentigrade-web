'use client'

import { useState, useEffect } from 'react'
import { products } from './products'

function currentOffers(time: number) {
  return products.filter(p => p.oldPrice !== undefined && p.oldPrice > p.price &&
    (!p.saleStartsAt || Date.parse(p.saleStartsAt) <= time) &&
    (!p.saleEndsAt || time < Date.parse(p.saleEndsAt)))
}

export function useCurrentOffers() {
  const [now, setNow] = useState(() => Date.now())
  useEffect(() => {
    const refresh = () => setNow(Date.now())
    const times = products.flatMap(p => [p.saleStartsAt, p.saleEndsAt])
      .filter((date): date is string => !!date).map(Date.parse).filter(time => time > now)
    const timer = times.length ? window.setTimeout(refresh, Math.min(2147483647, Math.max(1, Math.min(...times) - Date.now()))) : undefined
    window.addEventListener('focus', refresh)
    return () => { window.clearTimeout(timer); window.removeEventListener('focus', refresh) }
  }, [now])
  return currentOffers(now)
}
