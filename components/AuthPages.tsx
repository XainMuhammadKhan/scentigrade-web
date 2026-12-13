'use client'

import Link from 'next/link'
import { useState, type FormEvent } from 'react'
import { House } from './House'
import { sampleOrders, useAuth, useWishlist } from '../lib/store'

function navigateTo(path: string) {
  if (typeof window !== 'undefined') {
    window.location.assign(path)
  }
}

export function LoginPage() {
  const { user, login } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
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
                <div className="form-status success">
                  <p>
                    You are currently signed in as <strong>{user.firstName}</strong> ({user.email}).
                  </p>
                  <div className="auth-inline-actions">
                    <Link className="solid" href="/account">
                      Go to My Account
                    </Link>
                    <Link className="text-link" href="/collections/all">
                      Continue shopping
                    </Link>
                  </div>
                </div>
              ) : forgotMode ? (
                resetSent ? (
                  <div className="form-status success">
                    <p>
                      A recovery link has been dispatched to <strong>{email}</strong>. Please check your inbox.
                    </p>
                    <button
                      type="button"
                      className="solid"
                      onClick={() => {
                        setForgotMode(false)
                        setResetSent(false)
                      }}
                    >
                      Return to Sign In
                    </button>
                  </div>
                ) : (
                  <form className="luxury-form" onSubmit={onForgotSubmit}>
                    {error && <p className="form-status error">{error}</p>}
                    <label className="field">
                      <span>Email address</span>
                      <input
                        type="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="you@example.com"
                      />
                    </label>
                    <button type="submit" className="solid full-btn">
                      Send Recovery Link
                    </button>
                    <button type="button" className="text-link" onClick={() => setForgotMode(false)}>
                      Back to Sign In
                    </button>
                  </form>
                )
              ) : (
                <form className="luxury-form" onSubmit={onSubmit}>
                  {error && <p className="form-status error">{error}</p>}
                  <label className="field">
                    <span>Email address</span>
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={e => setEmail(e.target.value)}
                      placeholder="you@example.com"
                    />
                  </label>

                  <label className="field">
                    <span>Password</span>
                    <div className="password-wrap">
                      <input
                        type={showPassword ? 'text' : 'password'}
                        required
                        autoComplete="current-password"
                        value={password}
                        onChange={e => setPassword(e.target.value)}
                        placeholder="Enter your password"
                      />
                      <button
                        type="button"
                        className="pw-toggle"
                        onClick={() => setShowPassword(s => !s)}
                        aria-label={showPassword ? 'Hide password' : 'Show password'}
                      >
                        {showPassword ? 'Hide' : 'Show'}
                      </button>
                    </div>
                  </label>

                  <div className="auth-row-between">
                    <label className="check-field">
                      <input type="checkbox" checked={remember} onChange={e => setRemember(e.target.checked)} />
                      <span>Keep me signed in</span>
                    </label>
                    <button type="button" className="inline-link-btn" onClick={() => setForgotMode(true)}>
                      Forgot password?
                    </button>
                  </div>

                  <button type="submit" className="solid full-btn">
                    Sign In
                  </button>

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
              <Link href="/signup" className="text-link">
                Register a new account
              </Link>
            </aside>
          </div>
        </section>
      )}
    </House>
  )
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
                {error && <p className="form-status error">{error}</p>}

                <div className="field-row-2">
                  <label className="field">
                    <span>First name *</span>
                    <input
                      type="text"
                      required
                      autoComplete="given-name"
                      value={firstName}
                      onChange={e => setFirstName(e.target.value)}
                      placeholder="First name"
                    />
                  </label>
                  <label className="field">
                    <span>Last name *</span>
                    <input
                      type="text"
                      required
                      autoComplete="family-name"
                      value={lastName}
                      onChange={e => setLastName(e.target.value)}
                      placeholder="Last name"
                    />
                  </label>
                </div>

                <label className="field">
                  <span>Email address *</span>
                  <input
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    placeholder="you@example.com"
                  />
                </label>

                <label className="field">
                  <span>Phone / WhatsApp (optional)</span>
                  <input
                    type="tel"
                    autoComplete="tel"
                    value={phone}
                    onChange={e => setPhone(e.target.value)}
                    placeholder="+92 300 0000000"
                  />
                </label>

                <div className="field-row-2">
                  <label className="field">
                    <span>Password *</span>
                    <input
                      type="password"
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={password}
                      onChange={e => setPassword(e.target.value)}
                      placeholder="At least 6 characters"
                    />
                  </label>
                  <label className="field">
                    <span>Confirm password *</span>
                    <input
                      type="password"
                      required
                      minLength={6}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={e => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                    />
                  </label>
                </div>

                <label className="check-field">
                  <input type="checkbox" checked={newsletter} onChange={e => setNewsletter(e.target.checked)} />
                  <span>Receive private atelier dispatches and new release invitations</span>
                </label>

                <label className="check-field">
                  <input type="checkbox" checked={agreed} onChange={e => setAgreed(e.target.checked)} />
                  <span>
                    I agree to the{' '}
                    <Link href="/terms-of-service" className="gold-link">
                      Terms of Use
                    </Link>{' '}
                    and{' '}
                    <Link href="/privacy-policy" className="gold-link">
                      Privacy Policy
                    </Link>
                    .
                  </span>
                </label>

                <button type="submit" className="solid full-btn">
                  Create Account
                </button>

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

export function AccountPage() {
  const { user, loaded, logout } = useAuth()
  const wishlist = useWishlist()

  return (
    <House>
      {() => (
        <section className="page-shell">
          <div className="page-header">
            <p className="kicker">Customer Account</p>
            <h1>{user ? `Welcome back, ${user.firstName}` : 'My Account'}</h1>
            <p className="page-lead">
              {user
                ? 'Manage your profile, view recent orders, and access your saved fragrances.'
                : 'Sign in or create an account to view your orders and saved wishlist.'}
            </p>
          </div>

          {!loaded ? null : !user ? (
            <div className="empty-state-box">
              <p>You are not currently signed in.</p>
              <div className="auth-inline-actions">
                <Link href="/login" className="solid">
                  Sign In
                </Link>
                <Link href="/signup" className="text-link">
                  Create an account
                </Link>
              </div>
            </div>
          ) : (
            <div className="account-grid">
              <div className="info-card">
                <p className="kicker">Profile</p>
                <h3>
                  {user.firstName} {user.lastName}
                </h3>
                <p className="muted">{user.email}</p>
                {user.phone && <p className="muted">{user.phone}</p>}
                <p className="muted">Member since {user.createdAt}</p>
                <div className="auth-inline-actions" style={{ marginTop: 22 }}>
                  <Link href="/wishlist" className="text-link">
                    Wishlist ({wishlist.items.length})
                  </Link>
                  <button
                    type="button"
                    className="text-link"
                    onClick={() => {
                      logout()
                      navigateTo('/login')
                    }}
                  >
                    Sign Out
                  </button>
                </div>
              </div>

              <div className="info-card account-orders">
                <p className="kicker">Order History</p>
                <h3>Recent Orders</h3>
                <div className="order-list">
                  {sampleOrders.map(order => (
                    <article key={order.id} className="order-row">
                      <div>
                        <strong>Order #{order.id}</strong>
                        <p className="muted">
                          {order.date} · {order.items.map(i => `${i.name} ×${i.quantity}`).join(', ')}
                        </p>
                      </div>
                      <div className="order-meta">
                        <span className="status-pill">{order.status}</span>
                        <strong>${order.total}</strong>
                        <Link href={`/track-order?order=${order.id}`} className="gold-link">
                          Track
                        </Link>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </House>
  )
}
