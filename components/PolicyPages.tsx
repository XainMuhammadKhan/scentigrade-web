'use client'

import Link from 'next/link'
import { House } from './House'

export function ShippingPolicyPage() {
  return (
    <House>
      {() => (
        <section className="page-shell narrow-shell policy-shell">
          <div className="page-header">
            <p className="kicker">Delivery &amp; Fulfillment</p>
            <h1>Shipping Policy</h1>
            <p className="page-lead">
              Every Scentigrade° order is hand-packed in protective cushioning and dispatched through verified courier partners.
            </p>
          </div>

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
            <p>Complimentary delivery is offered on orders over $120. Orders below this threshold carry a flat standard courier fee calculated at checkout.</p>
          </div>

          <div className="policy-section">
            <h2>3. High-Value Orders &amp; Cash on Delivery</h2>
            <p>Cash on Delivery (COD) is available for eligible domestic orders. For high-value reserve orders, our concierge may confirm shipment with a partial advance payment.</p>
          </div>

          <div className="policy-section">
            <h2>4. Order Processing &amp; Tracking</h2>
            <p>
              Orders placed before 3:00 PM on working days are processed the same day. Once dispatched, you can follow your parcel in real time on our{' '}
              <Link href="/track-order" className="gold-link">
                Track My Order
              </Link>{' '}
              page.
            </p>
          </div>

          <div className="policy-section">
            <h2>5. Damaged or Missing Shipments</h2>
            <p>
              If an order arrives damaged, leaking, or with a missing item, please report it within 24 hours of delivery with photos or an unboxing video via our{' '}
              <Link href="/contact" className="gold-link">
                Contact Us
              </Link>{' '}
              page.
            </p>
          </div>
        </section>
      )}
    </House>
  )
}

export function ReturnPolicyPage() {
  return (
    <House>
      {() => (
        <section className="page-shell narrow-shell policy-shell">
          <div className="page-header">
            <p className="kicker">Care &amp; Assurance</p>
            <h1>Return &amp; Exchange Policy</h1>
            <p className="page-lead">
              We are committed to delivering every fragrance in pristine, factory-sealed condition.
            </p>
          </div>

          <div className="policy-section">
            <h2>Eligibility Criteria</h2>
            <p>
              Due to the hygienic nature of fine perfumery, we do not accept returns based on personal scent preference once a seal has been broken. Returns and exchanges are accepted for damaged, defective, or incorrect items.
            </p>
            <ul className="policy-list">
              <li>Return requests must be submitted within 24 hours of receiving your parcel.</li>
              <li>Items must remain unused, in original packaging, with the holographic seal intact (unless damaged in transit).</li>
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
              Approved refunds are processed within 5–7 working days back to your original payment method or as Scentigrade° store credit.
            </p>
          </div>
        </section>
      )}
    </House>
  )
}

export function PrivacyPolicyPage() {
  return (
    <House>
      {() => (
        <section className="page-shell narrow-shell policy-shell">
          <div className="page-header">
            <p className="kicker">Legal</p>
            <h1>Privacy Policy</h1>
            <p className="page-lead">Last Updated: December 2026</p>
          </div>

          <div className="policy-section">
            <h2>1. Information We Collect</h2>
            <p>
              When you browse Scentigrade°, create an account, or place an order, we collect information you voluntarily provide — including your name, email address, phone number, delivery address, and order preferences.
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
              We employ industry-standard safeguards to protect personal information and never sell your contact details to third parties. Data is shared strictly with logistics partners necessary to deliver your parcel.
            </p>
          </div>

          <div className="policy-section">
            <h2>4. Your Rights</h2>
            <p>
              You may request access to, correction of, or deletion of your account data at any time by contacting <strong>concierge@scentigrade.com</strong>.
            </p>
          </div>
        </section>
      )}
    </House>
  )
}

export function TermsPage() {
  return (
    <House>
      {() => (
        <section className="page-shell narrow-shell policy-shell">
          <div className="page-header">
            <p className="kicker">Legal</p>
            <h1>Terms of Use</h1>
            <p className="page-lead">Last Updated: December 2026</p>
          </div>

          <div className="policy-section">
            <h2>1. Access &amp; Account</h2>
            <p>
              By accessing Scentigrade°, creating an account, or placing an order, you confirm that the information provided is accurate and agree to maintain the confidentiality of your account credentials.
            </p>
          </div>

          <div className="policy-section">
            <h2>2. Products &amp; Pricing</h2>
            <p>
              All fragrances, presentation coffrets, and limited offers are subject to availability. Prices are displayed clearly on each product page and may be updated without prior notice.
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
              All Scentigrade° trademarks, bottle designs, photography, and editorial copy are the exclusive property of Scentigrade° and may not be reproduced without written permission.
            </p>
          </div>
        </section>
      )}
    </House>
  )
}
