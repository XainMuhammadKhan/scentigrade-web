'use client'

import Link from 'next/link'
import { PolicyLayout } from './PolicyLayout'

export function ShippingPolicyPage() {
  return (
    <PolicyLayout
      kicker="Delivery & Fulfillment"
      title="Shipping Policy"
      lead="Every Scentigrade° order is hand-packed in protective cushioning and dispatched through verified courier partners."
    >
      <div className="policy-section">
        <h2>1. Standard Delivery Timeframes</h2>
        <table className="policy-table">
          <thead>
            <tr>
              <th>Region</th>
              <th>Estimated Delivery Time</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Karachi</td>
              <td>1–3 working days</td>
            </tr>
            <tr>
              <td>Major Cities (Lahore, Islamabad, Rawalpindi, Faisalabad)</td>
              <td>3–5 working days</td>
            </tr>
            <tr>
              <td>Other Cities &amp; Remote Areas</td>
              <td>5–7 working days</td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="policy-section">
        <h2>2. Shipping Charges</h2>
        <p>
          Complimentary delivery is offered on orders over $120. Orders below this threshold carry a flat standard
          courier fee calculated at checkout.
        </p>
      </div>

      <div className="policy-section">
        <h2>3. High-Value Orders &amp; Cash on Delivery</h2>
        <p>
          Cash on Delivery (COD) is available for eligible domestic orders. For high-value reserve orders, our concierge
          may confirm shipment with a partial advance payment.
        </p>
      </div>

      <div className="policy-section">
        <h2>4. Order Processing &amp; Tracking</h2>
        <p>
          Orders placed before 3:00 PM on working days are processed the same day. Once dispatched, you can follow your
          parcel in real time on our{' '}
          <Link href="/track-order" className="gold-link">
            Track My Order
          </Link>{' '}
          page.
        </p>
      </div>

      <div className="policy-section">
        <h2>5. Damaged or Missing Shipments</h2>
        <p>
          If an order arrives damaged, leaking, or with a missing item, please report it within 24 hours of delivery
          with photos or an unboxing video via our{' '}
          <Link href="/contact" className="gold-link">
            Contact Us
          </Link>{' '}
          page.
        </p>
      </div>
    </PolicyLayout>
  )
}
