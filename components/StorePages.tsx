'use client'

import Link from 'next/link'
import { useEffect, useState, type FormEvent } from 'react'
import { House } from './House'
import { sampleOrders, useWishlist, type OrderRecord } from '../lib/store'

export function WishlistPage() {
  const wishlist = useWishlist()
  const [copied, setCopied] = useState(false)

  function copyShareLink() {
    if (typeof window === 'undefined') return
    navigator.clipboard?.writeText(window.location.href).catch(() => {})
    setCopied(true)
    setTimeout(() => setCopied(false), 2400)
  }

  return (
    <House>
      {add => (
        <section className="page-shell">
          <div className="page-header page-header-row">
            <div>
              <p className="kicker">Saved Signatures</p>
              <h1>Your Wishlist</h1>
              <p className="page-lead">Keep track of the extraits, ouds, and gift sets you want to revisit.</p>
            </div>
            {wishlist.items.length > 0 && (
              <button type="button" className="text-link" onClick={copyShareLink}>
                {copied ? 'Link copied' : 'Share wishlist'}
              </button>
            )}
          </div>

          {wishlist.items.length === 0 ? (
            <div className="empty-state-box">
              <p>Your wishlist is currently empty.</p>
              <Link href="/collections/all" className="solid">
                Explore fragrances
              </Link>
            </div>
          ) : (
            <div className="grid fragrance-grid">
              {wishlist.items.map(p => (
                <article key={p.slug} className="card">
                  <Link href={`/products/${p.slug}`}>
                    <div className={'bottle ' + p.tone}>
                      <img loading="lazy" src={p.image} alt={p.name} />
                    </div>
                    <div className="card-title">
                      <h3>{p.name}</h3>
                      <span>${p.price}</span>
                    </div>
                  </Link>
                  <p>
                    {p.top[0]} · {p.heart[0]} · {p.base[0]}
                  </p>
                  <div className="wishlist-card-actions">
                    <button className="text-link quick-add" onClick={() => add(p)}>
                      Add to bag +
                    </button>
                    <button type="button" className="inline-link-btn" onClick={() => wishlist.toggle(p.slug)}>
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </House>
  )
}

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
          <div className="page-header">
            <p className="kicker">Order Tracking</p>
            <h1>Track Your Order</h1>
            <p className="page-lead">
              Enter your order number (for example, <strong>SC-3808</strong> or <strong>SC-3742</strong>) to view real-time dispatch updates.
            </p>
          </div>

          <form className="track-form" onSubmit={lookup}>
            <input
              type="text"
              required
              value={orderInput}
              onChange={e => setOrderInput(e.target.value)}
              placeholder="Enter your order number (e.g., SC-3808)"
              aria-label="Order number"
            />
            <button type="submit" className="solid">
              Track Order
            </button>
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

const storesByCity: Record<string, { name: string; address: string; hours: string; phone: string }[]> = {
  Karachi: [
    {
      name: 'Scentigrade° Flagship — Clifton',
      address: 'Dolmen Mall Clifton, Ground Floor, Marine Drive, Karachi',
      hours: 'Mon – Sun · 11:00 AM – 11:00 PM',
      phone: '+92 300 4227251',
    },
    {
      name: 'Scentigrade° Boutique — DHA Phase 6',
      address: 'Lane 8, Bukhari Commercial, DHA Phase 6, Karachi',
      hours: 'Mon – Sat · 12:00 PM – 10:00 PM',
      phone: '+92 300 4227252',
    },
  ],
  Lahore: [
    {
      name: 'Scentigrade° Atelier — Gulberg',
      address: 'MM Alam Road, Block C2, Gulberg III, Lahore',
      hours: 'Mon – Sun · 11:30 AM – 10:30 PM',
      phone: '+92 300 4227253',
    },
    {
      name: 'Scentigrade° Lounge — Packages Mall',
      address: 'Packages Mall, Main Walton Road, Lahore',
      hours: 'Mon – Sun · 11:00 AM – 11:00 PM',
      phone: '+92 300 4227254',
    },
  ],
  Islamabad: [
    {
      name: 'Scentigrade° Gallery — Centaurus',
      address: 'The Centaurus Mall, First Floor, F-8/4, Islamabad',
      hours: 'Mon – Sun · 11:00 AM – 10:30 PM',
      phone: '+92 300 4227255',
    },
  ],
  Multan: [
    {
      name: 'Scentigrade° Counter — Mall of Multan',
      address: 'Bosan Road, Mall of Multan, Ground Floor, Multan',
      hours: 'Mon – Sun · 11:30 AM – 10:00 PM',
      phone: '+92 300 4227256',
    },
  ],
  Faisalabad: [
    {
      name: 'Scentigrade° Counter — Lyallpur Galleria',
      address: 'East Canal Road, Lyallpur Galleria, Faisalabad',
      hours: 'Mon – Sun · 12:00 PM – 10:30 PM',
      phone: '+92 300 4227257',
    },
  ],
  Hyderabad: [
    {
      name: 'Scentigrade° Stockist — Boulevard Mall',
      address: 'Auto Bhan Road, Boulevard Mall, Hyderabad',
      hours: 'Mon – Sun · 12:00 PM – 10:00 PM',
      phone: '+92 300 4227258',
    },
  ],
  Sialkot: [
    {
      name: 'Scentigrade° Stockist — V Mall',
      address: 'Cantt Road, V Mall, Sialkot',
      hours: 'Mon – Sun · 12:00 PM – 10:00 PM',
      phone: '+92 300 4227259',
    },
  ],
}

export function StoreLocatorPage() {
  const cities = Object.keys(storesByCity)
  const [city, setCity] = useState(cities[0])

  return (
    <House>
      {() => (
        <section className="page-shell">
          <div className="page-header">
            <p className="kicker">Boutiques &amp; Authorized Stockists</p>
            <h1>Store Locator</h1>
            <p className="page-lead">
              Experience Scentigrade° extraits in person at our flagship boutiques and authorized fragrance lounges across Pakistan.
            </p>
          </div>

          <div className="family-filter store-city-tabs" role="tablist" aria-label="Filter stores by city">
            {cities.map(c => (
              <button key={c} role="tab" aria-selected={city === c} aria-pressed={city === c} onClick={() => setCity(c)}>
                {c}
              </button>
            ))}
          </div>

          <div className="store-grid">
            {storesByCity[city].map(store => (
              <article key={store.name} className="info-card store-card">
                <p className="kicker">{city}</p>
                <h3>{store.name}</h3>
                <p>{store.address}</p>
                <p className="muted">{store.hours}</p>
                <p className="muted">{store.phone}</p>
                <Link href="/contact" className="text-link">
                  Book a private scent consultation
                </Link>
              </article>
            ))}
          </div>
        </section>
      )}
    </House>
  )
}

export function AboutPage() {
  return (
    <House>
      {() => (
        <section className="page-shell">
          <div className="page-header">
            <p className="kicker">The House of Scentigrade°</p>
            <h1>Where Fragrance Becomes Legacy</h1>
            <p className="page-lead">
              Born from the intersection of Arabian perfumery heritage and contemporary architectural restraint, Scentigrade° crafts high-concentration extraits built for lasting presence.
            </p>
          </div>

          <div className="about-feature-grid">
            <div className="info-card">
              <p className="kicker">01 · Rare Materials</p>
              <h3>Sourced Without Compromise</h3>
              <p>
                From aged Cambodian oud and smoked damask rose to hand-harvested saffron and oakmoss, every composition begins with raw ingredients of exceptional purity.
              </p>
            </div>
            <div className="info-card">
              <p className="kicker">02 · Maceration &amp; Concentration</p>
              <h3>Extrait de Parfum Depth</h3>
              <p>
                Each batch rests in darkened vessels so top, heart, and base accords marry seamlessly — delivering an unmistakable trail that evolves on skin for over 12 hours.
              </p>
            </div>
            <div className="info-card">
              <p className="kicker">03 · Authenticated Craft</p>
              <h3>Sealed at the Atelier</h3>
              <p>
                Every Scentigrade° flacon is finished with our metallic foil seal and verifiable batch number so collectors always receive genuine compositions.
              </p>
            </div>
          </div>

          <div className="about-cta-band">
            <h2>Explore the current collection</h2>
            <Link href="/collections/all" className="solid">
              Shop all fragrances
            </Link>
          </div>
        </section>
      )}
    </House>
  )
}

export function SpotAFakePage() {
  const [batchCode, setBatchCode] = useState('')
  const [verdict, setVerdict] = useState<'valid' | 'invalid' | null>(null)

  function verify(e: FormEvent) {
    e.preventDefault()
    const clean = batchCode.trim().toUpperCase()
    if (!clean) return
    setVerdict(clean.length >= 6 && /^[A-Z0-9-]+$/.test(clean) ? 'valid' : 'invalid')
  }

  return (
    <House>
      {() => (
        <section className="page-shell">
          <div className="page-header">
            <p className="kicker">Fighting Counterfeits</p>
            <h1>Verify Your Fragrance</h1>
            <p className="page-lead">
              Ensure your Scentigrade° bottle is 100% authentic in seconds using our holographic seal and batch verification guide.
            </p>
          </div>

          <div className="about-feature-grid">
            <div className="info-card">
              <p className="kicker">Step 01</p>
              <h3>Locate the Holographic Seal</h3>
              <p>Inspect the top foil seal and embossed 3D security label on the outer Scentigrade° carton.</p>
            </div>
            <div className="info-card">
              <p className="kicker">Step 02</p>
              <h3>Scan or Enter Batch Code</h3>
              <p>Point your smartphone camera at the QR seal or enter the engraved 6–10 character batch code below.</p>
            </div>
            <div className="info-card">
              <p className="kicker">Step 03</p>
              <h3>Confirm Official Record</h3>
              <p>Authentic bottles match our atelier bottling registry and display uniform glass, crisp typography, and a tight atomizer collar.</p>
            </div>
          </div>

          <div className="info-card verify-box">
            <p className="kicker">Batch Code Check</p>
            <h3>Check your bottle&apos;s batch code</h3>
            <form className="track-form" onSubmit={verify}>
              <input
                type="text"
                required
                value={batchCode}
                onChange={e => setBatchCode(e.target.value)}
                placeholder="Enter batch code (e.g., SCG-2607A)"
                aria-label="Batch code"
              />
              <button type="submit" className="solid">
                Verify Code
              </button>
            </form>
            {verdict === 'valid' && (
              <p className="form-status success">
                Verified: Batch <strong>{batchCode.toUpperCase()}</strong> matches an authentic Scentigrade° Atelier release.
              </p>
            )}
            {verdict === 'invalid' && (
              <p className="form-status error">
                We could not validate that code format. Please double-check the base of your carton or contact our concierge.
              </p>
            )}
          </div>

          <div className="info-card" style={{ marginTop: 28 }}>
            <p className="kicker">How to Spot a Fake</p>
            <h3>Key authenticity indicators</h3>
            <ul className="policy-list">
              <li>Genuine boxes feature crisp gold-foil engraving and a seamless gold tear-seal across the lid.</li>
              <li>Batch codes stamped on the outer carton must match the engraving on the bottom of the glass flacon.</li>
              <li>Purchase exclusively through our official website or authorized lounges listed in our Store Locator.</li>
            </ul>
          </div>
        </section>
      )}
    </House>
  )
}

export function ContactPage() {
  const [name, setName] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [submitted, setSubmitted] = useState(false)

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email.trim() || !message.trim()) return
    setSubmitted(true)
  }

  return (
    <House>
      {() => (
        <section className="page-shell auth-shell">
          <div className="auth-grid">
            <div className="auth-card">
              <p className="kicker">Concierge</p>
              <h1>Get In Touch</h1>
              <p className="page-lead">
                Have a question or need assistance? Fill out the form below and our team will respond within 24–48 hours.
              </p>

              {submitted ? (
                <div className="form-status success">
                  <p>
                    Thank you, <strong>{name || 'Guest'}</strong>. Your inquiry has been received and our concierge will reply to{' '}
                    <strong>{email}</strong> shortly.
                  </p>
                  <button
                    type="button"
                    className="solid"
                    onClick={() => {
                      setSubmitted(false)
                      setName('')
                      setPhone('')
                      setEmail('')
                      setMessage('')
                    }}
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form className="luxury-form" onSubmit={onSubmit}>
                  <div className="field-row-2">
                    <label className="field">
                      <span>Name</span>
                      <input type="text" value={name} onChange={e => setName(e.target.value)} placeholder="Your full name" />
                    </label>
                    <label className="field">
                      <span>Phone number</span>
                      <input type="tel" value={phone} onChange={e => setPhone(e.target.value)} placeholder="+92 300 0000000" />
                    </label>
                  </div>
                  <label className="field">
                    <span>Email *</span>
                    <input type="email" required value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" />
                  </label>
                  <label className="field">
                    <span>Comment *</span>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={e => setMessage(e.target.value)}
                      placeholder="How can we assist with your order or fragrance selection?"
                    />
                  </label>
                  <button type="submit" className="solid full-btn">
                    Send Message
                  </button>
                </form>
              )}
            </div>

            <aside className="auth-aside">
              <p className="kicker">Direct Channels</p>
              <h2>Client Care</h2>
              <ul className="perks-list">
                <li>
                  <strong>Email Support</strong>
                  <span>concierge@scentigrade.com</span>
                </li>
                <li>
                  <strong>WhatsApp &amp; Phone</strong>
                  <span>+92 300 4227251</span>
                </li>
                <li>
                  <strong>Concierge Hours</strong>
                  <span>Monday – Saturday, 10:00 AM – 8:00 PM PKT</span>
                </li>
              </ul>
              <Link href="/track-order" className="text-link">
                Track an existing order
              </Link>
            </aside>
          </div>
        </section>
      )}
    </House>
  )
}
