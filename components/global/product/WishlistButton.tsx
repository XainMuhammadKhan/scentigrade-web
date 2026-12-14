'use client'

import { useWishlist } from '../../../lib/store'

type WishlistButtonProps = {
  slug: string
  productName: string
  mode?: 'icon' | 'pill'
}

export function WishlistButton({ slug, productName, mode = 'icon' }: WishlistButtonProps) {
  const wishlist = useWishlist()
  const saved = wishlist.has(slug)

  if (mode === 'pill') {
    return (
      <button
        type="button"
        className="wishlist-pdp-btn"
        aria-pressed={saved}
        onClick={() => wishlist.toggle(slug)}
      >
        {saved ? '♥ Saved' : '♡ Wishlist'}
      </button>
    )
  }

  return (
    <button
      type="button"
      className={`wishlist-heart${saved ? ' is-saved' : ''}`}
      aria-label={saved ? `Remove ${productName} from wishlist` : `Save ${productName} to wishlist`}
      aria-pressed={saved}
      onClick={() => wishlist.toggle(slug)}
    >
      {saved ? '♥' : '♡'}
    </button>
  )
}
