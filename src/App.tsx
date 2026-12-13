import Storefront from '../components/Storefront'
import ProductDetail from '../components/ProductDetail'
import { LoginPage, SignupPage, AccountPage } from '../components/AuthPages'
import { CollectionPage } from '../components/CollectionPage'
import {
  AboutPage,
  ContactPage,
  SpotAFakePage,
  StoreLocatorPage,
  TrackOrderPage,
  WishlistPage,
} from '../components/StorePages'
import {
  PrivacyPolicyPage,
  ReturnPolicyPage,
  ShippingPolicyPage,
  TermsPage,
} from '../components/PolicyPages'
import { getProduct } from '../lib/products'

export default function App() {
  const pathname = window.location.pathname.replace(/\/+$/, '') || '/'

  const productSlug = pathname.match(/^\/products\/([^/]+)$/)?.[1]
  if (productSlug) {
    const product = getProduct(productSlug)
    if (product) return <ProductDetail product={product} />
    return (
      <main className="page-shell">
        <h1>Fragrance unavailable</h1>
        <a className="solid" href="/">
          Return to Scentigrade°
        </a>
      </main>
    )
  }

  const collectionSlug = pathname.match(/^\/collections\/([^/]+)$/)?.[1]
  if (collectionSlug) return <CollectionPage slug={collectionSlug} />
  if (pathname === '/collections') return <CollectionPage slug="all" />

  if (pathname === '/login') return <LoginPage />
  if (pathname === '/signup') return <SignupPage />
  if (pathname === '/account') return <AccountPage />
  if (pathname === '/wishlist') return <WishlistPage />
  if (pathname === '/track-order') return <TrackOrderPage />
  if (pathname === '/store-locator') return <StoreLocatorPage />
  if (pathname === '/about') return <AboutPage />
  if (pathname === '/spot-a-fake') return <SpotAFakePage />
  if (pathname === '/contact') return <ContactPage />
  if (pathname === '/shipping-policy') return <ShippingPolicyPage />
  if (pathname === '/return-policy') return <ReturnPolicyPage />
  if (pathname === '/privacy-policy') return <PrivacyPolicyPage />
  if (pathname === '/terms-of-service') return <TermsPage />

  return <Storefront />
}
