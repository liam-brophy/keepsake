'use client'

import { useState } from 'react'
import PortfolioCard from '@/components/PortfolioCard/PortfolioCard'
import styles from './ProjectsGrid.module.css'

const FILTERS = [
  { label: 'All',     match: null },
  { label: 'Zines',   match: 'zine' },
  { label: 'Posters', match: 'poster' },
  { label: 'Prints',  match: (tags) => tags?.some(t => t.includes('print')) },
]

export default function ProjectsGrid({ pieces }) {
  const [active, setActive] = useState('All')

  const filtered = pieces?.filter((piece) => {
    const f = FILTERS.find((f) => f.label === active)
    if (!f || !f.match) return true
    if (typeof f.match === 'function') return f.match(piece.tags)
    return piece.tags?.includes(f.match)
  }) ?? []

  return (
    <div className={styles.wrapper}>
      {/* Filter bar */}
      <div className={styles.filters} role="group" aria-label="Filter by type">
        {FILTERS.map((f) => (
          <button
            key={f.label}
            className={`${styles.filter} ${active === f.label ? styles.active : ''}`}
            onClick={() => setActive(f.label)}
            aria-pressed={active === f.label}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Grid */}
      {filtered.length > 0 ? (
        <div className={styles.grid}>
          {filtered.map((piece) => (
            <PortfolioCard key={piece._id} piece={piece} />
          ))}
        </div>
      ) : (
        <p className={styles.empty}>Nothing here yet.</p>
      )}
    </div>
  )
}
