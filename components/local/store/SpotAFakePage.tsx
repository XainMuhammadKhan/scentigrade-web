'use client'

import { useState, type FormEvent } from 'react'
import { House } from '../../global/layout'
import { Button, PageHeader, StatusBanner } from '../../global/ui'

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
          <PageHeader
            kicker="Fighting Counterfeits"
            title="Verify Your Fragrance"
            lead="Ensure your Scentigrade° bottle is 100% authentic in seconds using our holographic seal and batch verification guide."
          />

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
              <p>
                Authentic bottles match our atelier bottling registry and display uniform glass, crisp typography, and a
                tight atomizer collar.
              </p>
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
              <Button type="submit" variant="solid">
                Verify Code
              </Button>
            </form>
            {verdict === 'valid' && (
              <StatusBanner tone="success">
                Verified: Batch <strong>{batchCode.toUpperCase()}</strong> matches an authentic Scentigrade° Atelier
                release.
              </StatusBanner>
            )}
            {verdict === 'invalid' && (
              <StatusBanner tone="error">
                We could not validate that code format. Please double-check the base of your carton or contact our
                concierge.
              </StatusBanner>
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
