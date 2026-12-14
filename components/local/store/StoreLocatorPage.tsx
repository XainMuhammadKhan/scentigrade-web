'use client'

import { useState } from 'react'
import { House } from '../../global/layout'
import { ButtonLink, PageHeader } from '../../global/ui'

type StoreLocation = {
  name: string
  address: string
  hours: string
  phone: string
}

const storesByCity: Record<string, StoreLocation[]> = {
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
          <PageHeader
            kicker="Boutiques & Authorized Stockists"
            title="Store Locator"
            lead="Experience Scentigrade° extraits in person at our flagship boutiques and authorized fragrance lounges across Pakistan."
          />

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
                <ButtonLink variant="text" href="/contact">
                  Book a private scent consultation
                </ButtonLink>
              </article>
            ))}
          </div>
        </section>
      )}
    </House>
  )
}
