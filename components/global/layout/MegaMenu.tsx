'use client'

import Link from 'next/link'
import { megaMenuColumns } from '../../../lib/navigation'

type MegaMenuProps = {
  onSelect: () => void
}

export function MegaMenu({ onSelect }: MegaMenuProps) {
  return (
    <div className="mega-menu" role="region" aria-label="Shop collections">
      <div className="mega-menu-inner">
        {megaMenuColumns.map(col => (
          <div key={col.title} className="mega-col">
            <p className="mega-col-title">{col.title}</p>
            <ul>
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link href={href} onClick={onSelect}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <div className="mega-feature">
          <p className="kicker">Signature Reserve</p>
          <strong>Nocturne Oud</strong>
          <p>Aged Cambodian oud, black rose &amp; dark leather.</p>
          <Link href="/products/nocturne-oud" className="text-link" onClick={onSelect}>
            Explore edition
          </Link>
        </div>
      </div>
    </div>
  )
}
