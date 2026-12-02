'use client'

import Link from 'next/link'
import { useState } from 'react'
import { products, type Product } from '../lib/products'

const facets = ['Season', 'Occasion', 'Scent profile', 'Notes', 'Perfume name'] as const
type Facet = typeof facets[number]

function attributes(p: Product): Record<Facet, string[]> {
  return {
    Season: p.seasons, Occasion: p.occasions, 'Scent profile': p.profile,
    Notes: [...p.top, ...p.heart, ...p.base], 'Perfume name': [p.name],
  }
}

function normalize(text: string) {
  return text.toLowerCase().replace(/\bfall\b/g, 'autumn').trim()
}

const catalog = products.map(product => {
  const fields = attributes(product)
  const text = normalize([product.category, ...Object.values(fields).flat()].join(' '))
  return { product, fields, text }
})

export function FragranceSearch({ onChoose }: { onChoose: () => void }) {
  const [query, setQuery] = useState('')
  const [facet, setFacet] = useState<Facet>('Season')
  const [filters, setFilters] = useState<Partial<Record<Facet, string>>>({})
  const terms = normalize(query).split(/\s+/).filter(Boolean)
  const choices = [...new Set(catalog.flatMap(entry => entry.fields[facet]))]
  const results = catalog.filter(({fields, text}) =>
    terms.every(term => text.includes(term)) &&
    facets.every(key => !filters[key] || fields[key].includes(filters[key]!))
  )
  function toggle(key: Facet, value: string) {
    setFilters(current => ({ ...current, [key]: current[key] === value ? undefined : value }))
  }
  function reset() { setFilters({}); setQuery('') }

  return <div className="fragrance-finder">
    <h2>Find your <em>fragrance</em></h2>
    <input type="search" autoFocus aria-label="Search perfumes by name, note, scent profile, occasion, or season" placeholder="Try saffron, smoky or summer" value={query} onChange={e => setQuery(e.target.value)}/>
    <div className="finder-browse" role="group" aria-label="Explore by">
      {facets.map(key => <button key={key} type="button" aria-pressed={facet === key}
        aria-controls="finder-options" onClick={() => setFacet(key)}>{key}</button>)}
    </div>
    <div className="finder-options" id="finder-options" role="group" aria-label={facet}>
      {choices.map(value => <button key={value} aria-pressed={filters[facet] === value} onClick={() => toggle(facet, value)}>{value}</button>)}
    </div>
    {facets.some(key => key !== facet && filters[key]) && <div className="finder-active" role="group" aria-label="Other active filters">
      {facets.filter(key => key !== facet && filters[key]).map(key => <button key={key} aria-label={'Remove '+filters[key]+' filter'} onClick={() => toggle(key, filters[key]!)}>{filters[key]} ×</button>)}
    </div>}
    <div className="finder-count"><span role="status">{results.length} {results.length === 1 ? 'fragrance' : 'fragrances'}</span>
      {(query || Object.values(filters).some(Boolean)) && <button onClick={reset}>Clear search</button>}
    </div>
    <div className="search-list">{results.map(({product: p}) => <Link key={p.slug} href={'/products/'+p.slug} onClick={onChoose}>
      <img src={p.image} alt=""/><span className="finder-name">{p.name}<small>{p.profile.join(' · ')}</small></span><small>${p.price}</small>
    </Link>)}</div>
    {!results.length && <p>Try a different note or clear a filter to see more fragrances.</p>}
  </div>
}
