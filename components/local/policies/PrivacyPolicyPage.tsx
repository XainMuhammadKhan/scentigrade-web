'use client'

import { PolicyLayout } from './PolicyLayout'

export function PrivacyPolicyPage() {
  return (
    <PolicyLayout kicker="Legal" title="Privacy Policy" lead="Last Updated: December 2026">
      <div className="policy-section">
        <h2>1. Information We Collect</h2>
        <p>
          When you browse Scentigrade°, create an account, or place an order, we collect information you voluntarily
          provide — including your name, email address, phone number, delivery address, and order preferences.
        </p>
      </div>

      <div className="policy-section">
        <h2>2. How We Use Your Information</h2>
        <ul className="policy-list">
          <li>To fulfill, ship, and provide tracking updates for your fragrance orders.</li>
          <li>To maintain your customer account, order history, and saved wishlist.</li>
          <li>To respond to concierge inquiries and send private atelier dispatches if you opt in.</li>
        </ul>
      </div>

      <div className="policy-section">
        <h2>3. Data Security &amp; Retention</h2>
        <p>
          We employ industry-standard safeguards to protect personal information and never sell your contact details to
          third parties. Data is shared strictly with logistics partners necessary to deliver your parcel.
        </p>
      </div>

      <div className="policy-section">
        <h2>4. Your Rights</h2>
        <p>
          You may request access to, correction of, or deletion of your account data at any time by contacting{' '}
          <strong>concierge@scentigrade.com</strong>.
        </p>
      </div>
    </PolicyLayout>
  )
}
