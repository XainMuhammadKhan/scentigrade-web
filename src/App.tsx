import Storefront from '../components/Storefront'
import ProductDetail from '../components/ProductDetail'
import { getProduct } from '../lib/products'

export default function App() {
  const slug = window.location.pathname.match(/\/products\/([^/]+)\/?$/)?.[1]
  const product = slug && getProduct(slug)
  if (product) return <ProductDetail product={product} />
  if (slug) return <main><h1>Fragrance unavailable</h1><a href="/">Return to Scentigrade°</a></main>
  return <Storefront />
}
