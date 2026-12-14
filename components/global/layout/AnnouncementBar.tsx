'use client'

import { useCurrentOffers } from '../../../lib/useCurrentOffers'

export function AnnouncementBar() {
  const offers = useCurrentOffers()
  const messages = [
    'Complimentary delivery on orders over $120',
    ...offers.map(p => `${p.name} — save $${p.oldPrice! - p.price}`),
    '100% Authentic Extraits · Sealed at the Scentigrade° Atelier',
  ]

  return (
    <div className="notice">
      <div className="notice-window">
        <div className="notice-track">
          {[0, 1].map(copy => (
            <div key={copy} className="notice-group" aria-hidden={copy === 1}>
              {messages.map(message => (
                <span key={message}>{message}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
