'use client'

import Link from 'next/link'
import { MotionConfig } from 'framer-motion'
import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useCurrentOffers } from '../lib/useCurrentOffers'
import { products, type Product } from '../lib/products'

const routes = [['Fragrances', '/#collection'], ['Private Oud', '/products/nocturne-oud'], ['The atelier', '/#atelier'], ['Gifting', '/#gifting']]
type Panel = 'Menu' | 'Search' | 'Bag'

function MenuMark({ open = false }: { open?: boolean }) {
  return <svg className="menu-mark" aria-hidden="true" viewBox="0 0 30 24" fill="none">
    {open ? <path d="m6 5 15 14M6 19 21 5"/> : <path d="M2 7h16M2 12h25M2 17h17"/>}
    <circle cx="24.5" cy="4.5" r="2.6"/>
  </svg>
}

function SearchIcon() {
  return <svg aria-hidden="true" viewBox="0 0 20 20"><circle cx="8" cy="8" r="5.8"/><path d="m12.5 12.5 5 5"/></svg>
}

export function House({ children, overlay = false }: { children: (add: (item: Product) => void) => ReactNode; overlay?: boolean }) {
  const offers = useCurrentOffers()
  const messages = ['Complimentary delivery on orders over $120', ...offers.map(p => p.name + ' — save $' + (p.oldPrice! - p.price))]
  const [notice, setNotice] = useState(true)
  const [panel, setPanel] = useState<Panel | null>(null)
  const [query, setQuery] = useState('')
  const [bag, setBag] = useState<Product[]>([])
  const dialog = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    try {
      const ids: unknown = JSON.parse(localStorage.getItem('scentigrade-bag') ?? localStorage.getItem('aurelis-bag') ?? '[]')
      if (Array.isArray(ids)) setBag(ids.flatMap(id => products.filter(p => p.slug === id)))
    } catch { /* Storage may be unavailable in private browsing. */ }
  }, [])
  useEffect(() => {
    if (!panel) return
    dialog.current?.showModal()
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [panel])
  function save(items: Product[]) {
    setBag(items)
    try { localStorage.setItem('scentigrade-bag', JSON.stringify(items.map(i => i.slug))) } catch {}
  }
  function close() { dialog.current?.close(); setPanel(null); setQuery('') }
  const results = products.filter(p => [p.name,p.category,...p.top,...p.heart,...p.base].join(' ').toLowerCase().includes(query.trim().toLowerCase()))
  return <MotionConfig reducedMotion="user">
    {notice && <div className="notice">
      <div className="notice-window">
        <div className="notice-track">
          {[0, 1].map(copy => <div key={copy} className="notice-group" aria-hidden={copy === 1}>
            {messages.map(message => <span key={message}>{message}</span>)}
          </div>)}
        </div>
      </div>
      <button aria-label="Dismiss announcement" onClick={() => setNotice(false)}>×</button></div>}
    <div className="page-frame">
      <header className={overlay ? 'mast overlay' : 'mast'}>
        <button className="menu-toggle" aria-haspopup="dialog" aria-expanded={panel === 'Menu'} onClick={() => setPanel('Menu')}><MenuMark/>Menu</button>
        <Link className="logo" href="/" aria-label="Scentigrade° home">Scentigrade°</Link>
        <div className="mast-tools"><button aria-label="Search fragrances" onClick={() => setPanel('Search')}><SearchIcon/></button><button onClick={() => setPanel('Bag')}>Bag ({bag.length})</button></div>
      </header>
      <main>{children(item => { save([...bag, item]); setPanel('Bag') })}</main>
    </div>
    <footer><Link className="logo" href="/">Scentigrade°</Link><nav>{routes.map(([name,url]) => <a key={name} href={url}>{name}</a>)}</nav><small>© 2026 Scentigrade°</small></footer>
    {panel && <dialog ref={dialog} onCancel={close} onClick={e => { if(e.target===dialog.current) close() }} className={'panel panel-'+panel.toLowerCase()} aria-label={panel}>
      <div className="panel-body"><div className="panel-head"><span>{panel === 'Bag' ? 'Shopping bag ('+bag.length+')' : panel}</span><button aria-label={'Close '+panel} onClick={close}>{panel === 'Menu' ? <MenuMark open/> : '×'}</button></div>
      {panel === 'Menu' && <nav className="menu-links">{routes.map(([name,url]) => <a href={url} key={name} onClick={close}>{name}</a>)}</nav>}
      {panel === 'Search' && <><input autoFocus aria-label="Search by fragrance or note" placeholder="Search by fragrance or note" value={query} onChange={e => setQuery(e.target.value)}/><div className="search-list">{results.map(p => <Link key={p.slug} href={'/products/'+p.slug} onClick={close}>{p.name}<small>${p.price}</small></Link>)}{!results.length && <p>No fragrances match your search.</p>}</div></>}
      {panel === 'Bag' && <>{bag.length ? <>{bag.map((p,i) => <div className="bag-row" key={i}><img src={p.image} alt=""/><div>{p.name}<small>{p.size} · ${p.price}</small></div><button className="text-link" onClick={() => save(bag.filter((_,j) => i!==j))}>Remove</button></div>)}<p className="subtotal">Subtotal <b>${bag.reduce((n,p) => n+p.price,0)}</b></p></> : <p>Your bag is empty.</p>}<a className="solid" href="/#collection" onClick={close}>Continue shopping</a></>}
      </div></dialog>}
  </MotionConfig>
}

