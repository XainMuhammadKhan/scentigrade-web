'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { exploreFooterLinks, knowMoreFooterLinks, socialLinks } from '../../../lib/navigation'
import { Button } from '../ui'

export function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  function handleNewsletter(e: FormEvent) {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="site-footer">
      <div className="footer-grid">
        <div className="footer-col footer-about">
          <Link className="logo" href="/">
            Scentigrade°
          </Link>
          <h3 className="footer-heading">About Us</h3>
          <p className="footer-copy">
            Scentigrade° brings the timeless elegance of modern Arabian perfumery to discerning fragrance lovers — uniting rare oud, saffron, and luminous botanicals crafted for lasting presence.
          </p>
          <div className="footer-contact-mini">
            <span>Concierge: concierge@scentigrade.com</span>
            <span>WhatsApp &amp; Support: +92 300 4227251</span>
          </div>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Explore Scentigrade°</h3>
          <ul className="footer-list">
            {exploreFooterLinks.map(([name, url]) => (
              <li key={name}>
                <Link href={url}>{name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Know More</h3>
          <ul className="footer-list">
            {knowMoreFooterLinks.map(([name, url]) => (
              <li key={name}>
                <Link href={url}>{name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h3 className="footer-heading">Follow Us</h3>
          <ul className="footer-social">
            {socialLinks.map(([name, href]) => (
              <li key={name}>
                <a href={href} target="_blank" rel="noopener noreferrer">
                  {name}
                </a>
              </li>
            ))}
          </ul>

          <div className="footer-newsletter">
            <p className="footer-newsletter-label">Private Atelier Dispatches</p>
            {subscribed ? (
              <p className="footer-newsletter-thanks">Welcome to the Scentigrade° circle.</p>
            ) : (
              <form className="footer-newsletter-form" onSubmit={handleNewsletter}>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Your email address"
                  aria-label="Email address for newsletter"
                />
                <Button type="submit" variant="solid">
                  Join
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <small>© 2026 Scentigrade°. All rights reserved.</small>
        <div className="footer-legal-links">
          <Link href="/privacy-policy">Privacy Policy</Link>
          <span aria-hidden="true">|</span>
          <Link href="/terms-of-service">Terms of Use</Link>
        </div>
      </div>
    </footer>
  )
}
