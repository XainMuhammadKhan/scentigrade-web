'use client'

import Link from 'next/link'
import { sampleOrders, useAuth, useWishlist } from '../../../lib/store'
import { House } from '../../global/layout'
import { Button, ButtonLink, EmptyState, PageHeader } from '../../global/ui'

function navigateTo(path: string) {
  if (typeof window !== 'undefined') window.location.assign(path)
}

export function AccountPage() {
  const { user, loaded, logout } = useAuth()
  const wishlist = useWishlist()

  return (
    <House>
      {() => (
        <section className="page-shell">
          <PageHeader
            kicker="Customer Account"
            title={user ? `Welcome back, ${user.firstName}` : 'My Account'}
            lead={
              user
                ? 'Manage your profile, view recent orders, and access your saved fragrances.'
                : 'Sign in or create an account to view your orders and saved wishlist.'
            }
          />

          {!loaded ? null : !user ? (
            <EmptyState message="You are not currently signed in.">
              <div className="auth-inline-actions">
                <ButtonLink variant="solid" href="/login">
                  Sign In
                </ButtonLink>
                <ButtonLink variant="text" href="/signup">
                  Create an account
                </ButtonLink>
              </div>
            </EmptyState>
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
                  <ButtonLink variant="text" href="/wishlist">
                    Wishlist ({wishlist.items.length})
                  </ButtonLink>
                  <Button
                    variant="text"
                    onClick={() => {
                      logout()
                      navigateTo('/login')
                    }}
                  >
                    Sign Out
                  </Button>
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
