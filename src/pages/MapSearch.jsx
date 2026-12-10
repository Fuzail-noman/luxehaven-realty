import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApi, usePageTitle } from '../lib/hooks'
import { coordsOf, priceLabel, shortAddress, typeLabel } from '../lib/format'
import LazyMap from '../components/LazyMap'
import Img from '../components/Img'
import { Empty, ErrorState } from '../components/Feedback'

export default function MapSearch() {
  usePageTitle('Map Search')
  const [type, setType] = useState('')
  const [q, setQ] = useState('')
  const [active, setActive] = useState(null)
  const { data, loading, error, reload } = useApi('/properties', { params: { limit: 100, ...(type ? { listingType: type } : {}) } })

  const list = useMemo(() => {
    const items = data?.data || []
    if (!q.trim()) return items
    const s = q.toLowerCase()
    return items.filter((p) => `${p.title} ${p.address.city} ${p.address.state} ${p.address.zip}`.toLowerCase().includes(s))
  }, [data, q])

  const target = useMemo(() => {
    const p = list.find((x) => x._id === active)
    const c = p && coordsOf(p)
    return c ? { ...c, k: active } : null
  }, [active, list])

  return (
    <section className="pt-20">
      <div className="grid h-[calc(100vh-5rem)] min-h-[620px] lg:grid-cols-[430px_1fr]">
        <div className="order-2 flex min-h-0 flex-col border-r border-ink/10 bg-ivory lg:order-1">
          <div className="space-y-3 border-b border-ink/10 p-4">
            <h1 className="text-2xl font-bold">Map <span className="gold-text italic">search</span></h1>
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Filter by city, state or ZIP…" className="input" />
            <div className="flex gap-2">
              {[['', 'All'], ['sale', 'For sale'], ['rent', 'For rent']].map(([v, l]) => (
                <button key={l} onClick={() => setType(v)} className={`chip ${type === v ? 'chip-active' : ''}`}>{l}</button>
              ))}
              <span className="ml-auto self-center text-xs text-ink/55">{list.length} homes</span>
            </div>
          </div>
          <div className="min-h-0 flex-1 space-y-3 overflow-y-auto p-4">
            {error ? <ErrorState message={error} onRetry={reload} /> : loading ? (
              Array.from({ length: 5 }).map((_, i) => <div key={i} className="skeleton h-28" />)
            ) : list.length ? (
              list.map((p, i) => (
                <motion.button
                  key={p._id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: Math.min(i, 8) * 0.04 }}
                  onClick={() => setActive(p._id)}
                  className={`card flex w-full gap-3 overflow-hidden p-2 text-left transition hover:shadow-xl ${active === p._id ? '!border-gold ring-2 ring-gold/40' : ''}`}
                >
                  <Img src={p.images?.[0]} alt="" className="h-24 w-28 shrink-0 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1 py-1">
                    <p className="font-display text-lg font-bold text-gold-600">{priceLabel(p)}</p>
                    <p className="truncate text-sm font-semibold">{p.title}</p>
                    <p className="truncate text-xs text-ink/55">{shortAddress(p)} · {typeLabel(p.propertyType)}</p>
                    <div className="mt-1 flex items-center justify-between">
                      <p className="text-xs text-ink/65">{p.bedrooms} bd · {p.bathrooms} ba · {p.areaSqFt.toLocaleString()} sqft</p>
                      <Link to={`/properties/${p.slug}`} onClick={(e) => e.stopPropagation()} className="text-xs font-bold text-ink underline decoration-gold decoration-2 underline-offset-2">View</Link>
                    </div>
                  </div>
                </motion.button>
              ))
            ) : (
              <Empty title="No homes in this view" text="Try a different search term." />
            )}
          </div>
        </div>

        <div className="relative order-1 h-[55vh] lg:order-2 lg:h-auto">
          <LazyMap properties={list} activeId={active} flyTarget={target} height="h-full" className="!rounded-none" />
        </div>
      </div>
    </section>
  )
}
