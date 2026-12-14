'use client'

import Link from 'next/link'
import { PolicyLayout } from './PolicyLayout'

export function ReturnPolicyPage() {
  return (
    <PolicyLayout
      kicker="Care & Assurance"
      title="Return & Exchange Policy"
      lead="We are committed to delivering every fragrance in pristine, factory-sealed condition."
    >
      <div className="policy-section">
        <h2>Eligibility Criteria</h2>
        <p>
          Due to the hygienic nature of fine perfumery, we do not accept returns based on personal scent preference once
          a seal has been broken. Returns and exchanges are accepted for damaged, defective, or incorrect items.
        </p>
        <ul className="policy-list">
          <li>Return requests must be submitted within 24 hours of receiving your parcel.</li>
          <li>
            Items must remain unused, in original packaging, with the holographic seal intact (unless damaged in
            transit).
          </li>
          <li>Clear photographs or a short unboxing video must accompany damage or wrong-item claims.</li>
        </ul>
      </div>

      <div className="policy-section">
        <h2>Return Process</h2>
        <p>
          Reach out to our concierge at <strong>concierge@scentigrade.com</strong> or via our{' '}
          <Link href="/contact" className="gold-link">
            Contact page
          </Link>{' '}
          with your order number and details. Once approved, we arrange pickup or replacement dispatch promptly.
        </p>
      </div>

      <div className="policy-section">
        <h2>Refund Timeline</h2>
        <p>
          Approved refunds are processed within 5–7 working days back to your original payment method or as Scentigrade°
          store credit.
        </p>
      </div>
    </PolicyLayout>
  )
}
