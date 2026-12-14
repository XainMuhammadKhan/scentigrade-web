'use client'

import Link from 'next/link'
import { PolicyLayout } from './PolicyLayout'

export function TermsPage() {
  return (
    <PolicyLayout kicker="Legal" title="Terms of Use" lead="Last Updated: December 2026">
      <div className="policy-section">
        <h2>1. Access &amp; Account</h2>
        <p>
          By accessing Scentigrade°, creating an account, or placing an order, you confirm that the information provided
          is accurate and agree to maintain the confidentiality of your account credentials.
        </p>
      </div>

      <div className="policy-section">
        <h2>2. Products &amp; Pricing</h2>
        <p>
          All fragrances, presentation coffrets, and limited offers are subject to availability. Prices are displayed
          clearly on each product page and may be updated without prior notice.
        </p>
      </div>

      <div className="policy-section">
        <h2>3. Orders, Shipping &amp; Returns</h2>
        <p>
          Fulfillment, delivery timeframes, and return eligibility are governed by our{' '}
          <Link href="/shipping-policy" className="gold-link">
            Shipping Policy
          </Link>{' '}
          and{' '}
          <Link href="/return-policy" className="gold-link">
            Return Policy
          </Link>
          .
        </p>
      </div>

      <div className="policy-section">
        <h2>4. Intellectual Property</h2>
        <p>
          All Scentigrade° trademarks, bottle designs, photography, and editorial copy are the exclusive property of
          Scentigrade° and may not be reproduced without written permission.
        </p>
      </div>
    </PolicyLayout>
  )
}
