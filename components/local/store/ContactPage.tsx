'use client'

import { useState, type FormEvent } from 'react'
import { House } from '../../global/layout'
import { Button, ButtonLink, InputField, StatusBanner, TextareaField } from '../../global/ui'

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
                <StatusBanner tone="success">
                  <p>
                    Thank you, <strong>{name || 'Guest'}</strong>. Your inquiry has been received and our concierge will
                    reply to <strong>{email}</strong> shortly.
                  </p>
                  <Button
                    variant="solid"
                    onClick={() => {
                      setSubmitted(false)
                      setName('')
                      setPhone('')
                      setEmail('')
                      setMessage('')
                    }}
                  >
                    Send another message
                  </Button>
                </StatusBanner>
              ) : (
                <form className="luxury-form" onSubmit={onSubmit}>
                  <div className="field-row-2">
                    <InputField
                      label="Name"
                      type="text"
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Your full name"
                    />
                    <InputField
                      label="Phone number"
                      type="tel"
                      value={phone}
                      onChange={e => setPhone(e.target.value)}
                      placeholder="+92 300 0000000"
                    />
                  </div>
                  <InputField
                    label="Email *"
                    type="email"
                    required
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                  <TextareaField
                    label="Comment *"
                    required
                    rows={5}
                    value={message}
                    onChange={e => setMessage(e.target.value)}
                    placeholder="How can we assist with your order or fragrance selection?"
                  />
                  <Button type="submit" variant="solid" fullWidth>
                    Send Message
                  </Button>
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
              <ButtonLink variant="text" href="/track-order">
                Track an existing order
              </ButtonLink>
            </aside>
          </div>
        </section>
      )}
    </House>
  )
}
