'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { useAuth } from '../../../lib/store'
import { House } from '../../global/layout'
import { Button, ButtonLink, CheckboxField, InputField, PasswordField, StatusBanner } from '../../global/ui'

function navigateTo(path: string) {
  if (typeof window !== 'undefined') window.location.assign(path)
}

export function LoginPage() {
  const { user, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [remember, setRemember] = useState(true)
  const [forgotMode, setForgotMode] = useState(false)
  const [resetSent, setResetSent] = useState(false)
  const [error, setError] = useState('')

  function onSubmit(e: FormEvent) {
    e.preventDefault()
    setError('')
    const res = login(email, password)
    if (!res.ok) {
      setError(res.error ?? 'Unable to sign in.')
      return
    }
    navigateTo('/account')
  }

  function onForgotSubmit(e: FormEvent) {
    e.preventDefault()
    if (!email.trim()) {
      setError('Please enter your email address.')
      return
    }
    setError('')
    setResetSent(true)
  }

  return (
    <House>
      {() => (
        <section className="page-shell auth-shell">
          <div className="auth-grid">
            <div className="auth-card">
              <p className="kicker">Member Access</p>
              <h1>{forgotMode ? 'Reset your password' : 'Sign in to Scentigrade°'}</h1>
              <p className="page-lead">
                {forgotMode
                  ? 'Enter the email associated with your Scentigrade° account and we will send a password recovery link.'
                  : 'Access your orders, saved wishlist, and private atelier releases.'}
              </p>

              {user && !forgotMode ? (
                <StatusBanner tone="success">
                  <p>
                    You are currently signed in as <strong>{user.firstName}</strong> ({user.email}).
                  </p>
                  <div className="auth-inline-actions">
                    <ButtonLink variant="solid" href="/account">
                      Go to My Account
                    </ButtonLink>
                    <ButtonLink variant="text" href="/collections/all">
                      Continue shopping
                    </ButtonLink>
                  </div>
                </StatusBanner>
              ) : forgotMode ? (
                resetSent ? (
                  <StatusBanner tone="success">
                    <p>
                      A recovery link has been dispatched to <strong>{email}</strong>. Please check your inbox.
                    </p>
                    <Button
                      variant="solid"
                      onClick={() => {
                        setForgotMode(false)
                        setResetSent(false)
                      }}
                    >
                      Return to Sign In
                    </Button>
                  </StatusBanner>
                ) : (
                  <form className="luxury-form" onSubmit={onForgotSubmit}>
                    {error && <StatusBanner tone="error">{error}</StatusBanner>}
                    <InputField
                      label="Email address"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                    <Button type="submit" variant="solid" fullWidth>
                      Send Recovery Link
                    </Button>
                    <Button variant="text" onClick={() => setForgotMode(false)}>
                      Back to Sign In
                    </Button>
                  </form>
                )
              ) : (
                <form className="luxury-form" onSubmit={onSubmit}>
                  {error && <StatusBanner tone="error">{error}</StatusBanner>}
                  <InputField
                    label="Email address"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />

                  <PasswordField
                    label="Password"
                    required
                    autoComplete="current-password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    placeholder="Enter your password"
                  />

                  <div className="auth-row-between">
                    <CheckboxField checked={remember} onChange={setRemember}>
                      Keep me signed in
                    </CheckboxField>
                    <Button variant="inline" onClick={() => setForgotMode(true)}>
                      Forgot password?
                    </Button>
                  </div>

                  <Button type="submit" variant="solid" fullWidth>
                    Sign In
                  </Button>

                  <p className="auth-switch">
                    New to Scentigrade°?{' '}
                    <Link href="/signup" className="gold-link">
                      Create an account
                    </Link>
                  </p>
                </form>
              )}
            </div>

            <aside className="auth-aside">
              <p className="kicker">The Scentigrade° Circle</p>
              <h2>Crafted for returning collectors</h2>
              <ul className="perks-list">
                <li>
                  <strong>Real-time order tracking</strong>
                  <span>Follow every shipment from our atelier straight to your door.</span>
                </li>
                <li>
                  <strong>Curated wishlist</strong>
                  <span>Save extraits, private ouds, and gift sets across devices.</span>
                </li>
                <li>
                  <strong>Effortless checkout</strong>
                  <span>Store delivery details for seamless nationwide ordering.</span>
                </li>
                <li>
                  <strong>Authenticity assurance</strong>
                  <span>Verified batch records for every sealed bottle you purchase.</span>
                </li>
              </ul>
              <ButtonLink variant="text" href="/signup">
                Register a new account
              </ButtonLink>
            </aside>
          </div>
        </section>
      )}
    </House>
  )
}
