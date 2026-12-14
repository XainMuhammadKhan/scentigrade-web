'use client'

import { Button, ButtonLink, Drawer } from '../ui'
import type { Product } from '../../../lib/products'
import type { UserAccount } from '../../../lib/store'

type BagDrawerProps = {
  open: boolean
  onClose: () => void
  items: Product[]
  onRemoveAt: (index: number) => void
  user: UserAccount | null
}

export function BagDrawer({ open, onClose, items, onRemoveAt, user }: BagDrawerProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price, 0)

  return (
    <Drawer open={open} onClose={onClose} title={`Shopping bag (${items.length})`} ariaLabel="Bag" variant="bag">
      {items.length ? (
        <>
          {items.map((p, i) => (
            <div className="bag-row" key={`${p.slug}-${i}`}>
              <img src={p.image} alt="" />
              <div>
                {p.name}
                <small>
                  {p.size} · ${p.price}
                </small>
              </div>
              <Button variant="text" onClick={() => onRemoveAt(i)}>
                Remove
              </Button>
            </div>
          ))}
          <p className="subtotal">
            Subtotal <b>${subtotal}</b>
          </p>
        </>
      ) : (
        <p>Your bag is empty.</p>
      )}

      <div className="bag-actions">
        <ButtonLink variant="solid" href="/collections/all" onClick={onClose}>
          Continue shopping
        </ButtonLink>
        {items.length > 0 && (
          <ButtonLink variant="text" href={user ? '/account' : '/login'} onClick={onClose}>
            {user ? 'Proceed to account' : 'Sign in for faster checkout'}
          </ButtonLink>
        )}
      </div>
    </Drawer>
  )
}
