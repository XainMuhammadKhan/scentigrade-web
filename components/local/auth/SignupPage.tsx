'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { useAuth } from '../../../lib/store'
import { House } from '../../global/layout'
import { Button, CheckboxField, InputField, StatusBanner } from '../../global/ui'

function navigateTo(path: string) {
  if (typeof window !== 'undefined') window.location.assign(path)
}

export function SignupPage() {
  const { signup } = useAuth()
  const [firstName, setFirstName] = useState('')
  const [lastName, setLastName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [newsletter, setNewsletter] = useState(true)
  const [agreed, setAgreed] = useState(true)
  const [error, setError] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    if (password.length < 6) {
      setError('Password must be at least 6 characters long.')
      return
    }
    if (password !== confirmPassword) {
      setError('Passwords do not match.')
      return
    }
    if (!agreed) {
      setError('Please agree to the Terms of Use and Privacy Policy to continue.')
      return
    }
    const res = signup({ firstName, lastName, email, phone, password })
    if (!res.ok) {
      setError(res.error ?? 'Unable to create account.')
      return
    }
    navigateTo('/account')
  }

  return (
    <House>
      {() => (
        <section className="page-shell auth-shell">
          <div className="auth-grid">
            <div className="auth-card">
              <p className="kicker">Create Account</p>
              <h1>Join Scentigrade°</h1>
              <p className="page-lead">
                Create your personal account for faster checkout, order tracking, and exclusive early access to new drops.
              </p>

              <form className="luxury-form" onSubmit={onSubmit}>
                {error && <StatusBanner tone="error">{error}</StatusBanner>}

                <div className="field-row-2">
                  <InputField
                    label="First name *"
                    type="text"
                    required
                    autoComplete="given-name"
                    value={firstName}
                    onChange={e => setFirstName(e.target.value)}
                    placeholder="First name"
                  />
                  <InputField
                    label="Last name *"
                    type="text"
                    required
                    autoComplete="family-name"
                    value={lastName}
                    onChange={e => setLastName(e.target.value)}
                    placeholder="Last name"
                  />
                </div>

                <InputField
                  label="Email address *"
                  type="email"
                  required
                  autoComplete="email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="you@example.com"
                />

                <InputField
                  label="Phone / WhatsApp (optional)"
                  type="tel"
                  autoComplete="tel"
                  value={phone}
                  onChange={e => setPhone(e.target.value)}
                  placeholder="+92 300 0000000"
                />

                <div className="field-row-2">
                  <InputField
                    label="Password *"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="At least 6 characters"
                  />
                  <InputField
                    label="Confirm password *"
                    type="password"
                    required
                    minLength={6}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={e => setConfirmPassword(e.target.value)}
                    placeholder="Repeat password"
                  />
                </div>

                <CheckboxField checked={newsletter} onChange={setNewsletter}>
                  Receive private atelier dispatches and new release invitations
                </CheckboxField>

                <CheckboxField checked={agreed} onChange={setAgreed}>
                  I agree to the{' '}
                  <Link href="/terms-of-service" className="gold-link">
                    Terms of Use
                  </Link>{' '}
                  and{' '}
                  <Link href="/privacy-policy" className="gold-link">
                    Privacy Policy
                  </Link>
                  .
                </CheckboxField>

                <Button type="submit" variant="solid" fullWidth>
                  Create Account
                </Button>

                <p className="auth-switch">
                  Already have an account?{' '}
                  <Link href="/login" className="gold-link">
                    Sign in
                  </Link>
                </p>
              </form>
            </div>

            <aside className="auth-aside">
              <p className="kicker">Member Privileges</p>
              <h2>Modern Arabian perfumery, tailored to you</h2>
              <ul className="perks-list">
                <li>
                  <strong>Complimentary delivery over $120</strong>
                  <span>Carefully cushioned and sealed for safe transit nationwide.</span>
                </li>
                <li>
                  <strong>24-hour authenticity &amp; care guarantee</strong>
                  <span>Dedicated concierge support for every order placed.</span>
                </li>
                <li>
                  <strong>Private gifting notes</strong>
                  <span>Add handwritten cards to ribboned presentation coffrets.</span>
                </li>
              </ul>
            </aside>
          </div>
        </section>
      )}
    </House>
  )
}
