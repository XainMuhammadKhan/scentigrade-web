'use client'

import { useEffect, useState, type FormEvent } from 'react'
import { sampleOrders, type OrderRecord } from '../../../lib/store'
import { House } from '../../global/layout'
import { Button, PageHeader } from '../../global/ui'

const trackingSteps: OrderRecord['status'][] = [
  'Confirmed',
  'Prepared at Atelier',
  'Dispatched',
  'In Transit',
  'Delivered',
]

export function TrackOrderPage() {
  const [orderInput, setOrderInput] = useState('')
  const [result, setResult] = useState<OrderRecord | null>(null)
  const [searched, setSearched] = useState(false)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const q = new URLSearchParams(window.location.search).get('order')
    if (q) {
      setOrderInput(q)
      const found = sampleOrders.find(o => o.id.toLowerCase() === q.toLowerCase())
      if (found) {
        setResult(found)
        setSearched(true)
      }
    }
  }, [])

  function lookup(e: FormEvent) {
    e.preventDefault()
    const clean = orderInput.trim().toUpperCase().replace(/^#/, '')
    if (!clean) return
    setSearched(true)
    const found = sampleOrders.find(o => o.id.toUpperCase() === clean || o.id.endsWith(clean))
    if (found) {
      setResult(found)
    } else {
      setResult({
        id: clean.startsWith('SC-') ? clean : `SC-${clean}`,
        date: 'December 12, 2026',
        status: 'Prepared at Atelier',
        items: [{ slug: 'velvet-ember', name: 'Velvet Ember', price: 148, quantity: 1 }],
        total: 148,
        city: 'Lahore',
        courier: 'Scentigrade° Express Courier',
        trackingCode: `SCG-PK-${clean.replace(/\D/g, '').padEnd(6, '4').slice(0, 6)}`,
      })
    }
  }

  const activeStep = result ? trackingSteps.indexOf(result.status) : -1

  return (
    <House>
      {() => (
        <section className="page-shell narrow-shell">
          <PageHeader
            kicker="Order Tracking"
            title="Track Your Order"
            lead={
              <>
                Enter your order number (for example, <strong>SC-3808</strong> or <strong>SC-3742</strong>) to view
                real-time dispatch updates.
              </>
            }
          />

          <form className="track-form" onSubmit={lookup}>
            <input
              type="text"
              required
              value={orderInput}
              onChange={e => setOrderInput(e.target.value)}
              placeholder="Enter your order number (e.g., SC-3808)"
              aria-label="Order number"
            />
            <Button type="submit" variant="solid">
              Track Order
            </Button>
          </form>

          {searched && result && (
            <div className="info-card track-result">
              <div className="track-head">
                <div>
                  <p className="kicker">Order #{result.id}</p>
                  <h3>{result.status}</h3>
                </div>
                <div className="track-meta">
                  <span>Placed {result.date}</span>
                  <span>
                    {result.courier} · {result.trackingCode}
                  </span>
                </div>
              </div>

              <ol className="track-timeline">
                {trackingSteps.map((step, i) => (
                  <li key={step} className={i <= activeStep ? 'is-complete' : ''}>
                    <span className="step-dot" aria-hidden="true" />
                    <span>{step}</span>
                  </li>
                ))}
              </ol>

              <div className="track-items">
                <p className="kicker">Shipment Contents</p>
                {result.items.map(item => (
                  <div key={item.slug} className="track-item-row">
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <strong>${item.price * item.quantity}</strong>
                  </div>
                ))}
                <div className="track-item-row total">
                  <span>Destination: {result.city}</span>
                  <strong>Total ${result.total}</strong>
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </House>
  )
}
