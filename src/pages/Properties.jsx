import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useApi, useDebounce, usePageTitle } from '../lib/hooks'
import PageHero from '../components/PageHero'
import PropertyFilters from '../components/PropertyFilters'
import PropertyCard from '../components/PropertyCard'
import Pagination from '../components/Pagination'
import { CardSkeleton, Empty, ErrorState } from '../components/Feedback'

const KEYS = ['q', 'listingType', 'propertyType', 'city', 'minPrice', 'maxPrice', 'beds', 'baths', 'minArea', 'maxArea', 'sort']

export default function Properties() {
  usePageTitle('Properties')
  const [params, setParams] = useSearchParams()
  const [view, setView] = useState('grid')
  const [drawer, setDrawer] = useState(false)
  const meta = useApi('/properties/meta')

  const values = useMemo(() => Object.fromEntries(KEYS.map((k) => [k, params.get(k) || ''])), [params])
  const page = Number(params.get('page')) || 1

  // keep the search box responsive and debounce the API call
  const [qLocal, setQLocal] = useState(values.q)
  useEffect(() => setQLocal(values.q), [values.q])
  const qDebounced = useDebounce(qLocal, 450)
  useEffect(() => {
    if (qDebounced !== values.q) update({ q: qDebounced })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [qDebounced])

  const update = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => (v ? next.set(k, v) : next.delete(k)))
    if (!('page' in patch)) next.delete('page')
    setParams(next, { replace: true })
  }

  const apiParams = { ...Object.fromEntries(Object.entries(values).filter(([, v]) => v)), page, limit: 9 }
  const { data, loading, error, reload } = useApi('/properties', { params: apiParams })

  const activeCount = KEYS.filter((k) => k !== 'sort' && values[k]).length
  const title = values.listingType === 'rent' ? 'Luxury Rentals' : values.listingType === 'sale' ? 'Homes for Sale' : 'All Properties'

  const filters = (
    <PropertyFilters
      values={{ ...values, q: qLocal }}
      meta={meta.data?.data}
      onChange={(patch) => ('q' in patch ? setQLocal(patch.q) : update(patch))}
      onReset={() => { setQLocal(''); setParams({}, { replace: true }) }}
    />
  )

  return (
    <>
      <PageHero compact title={title} highlight="across America" subtitle="Filter by location, price and features to find the residence that fits." crumbs={[{ label: 'Properties' }]} image="1613490493576-7fde63acd811" />

      <section className="container-x py-12">
        <div className="grid gap-10 lg:grid-cols-[320px_1fr]">
          <aside className="hidden lg:block">
            <div className="card sticky top-28 max-h-[calc(100vh-8rem)] overflow-y-auto p-6">{filters}</div>
          </aside>

          <div>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-ink/60">
                {loading ? 'Searching…' : <><b className="text-ink">{data?.total ?? 0}</b> properties found</>}
              </p>
              <div className="flex items-center gap-3">
                <button onClick={() => setDrawer(true)} className="btn-dark btn-sm lg:hidden">
                  Filters {activeCount > 0 && <span className="rounded-full bg-gold px-1.5 text-ink">{activeCount}</span>}
                </button>
                <select value={values.sort} onChange={(e) => update({ sort: e.target.value })} className="input !w-auto !py-2.5">
                  <option value="">Newest</option>
                  <option value="price_asc">Price: Low to High</option>
                  <option value="price_desc">Price: High to Low</option>
                  <option value="area_desc">Largest</option>
                  <option value="popular">Most viewed</option>
                </select>
                <div className="hidden rounded-full bg-white p-1 shadow-sm sm:flex">
                  {['grid', 'list'].map((v) => (
                    <button key={v} onClick={() => setView(v)} className={`rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition ${view === v ? 'bg-ink text-white' : 'text-ink/60'}`}>{v}</button>
                  ))}
                </div>
              </div>
            </div>

            {error ? (
              <ErrorState message={error} onRetry={reload} />
            ) : loading ? (
              <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3"><CardSkeleton count={6} /></div>
            ) : data?.data?.length ? (
              <motion.div layout className={`grid gap-7 ${view === 'list' ? 'grid-cols-1' : 'md:grid-cols-2 xl:grid-cols-3'}`}>
                {data.data.map((p, i) => <PropertyCard key={p._id} property={p} index={i} view={view} />)}
              </motion.div>
            ) : (
              <Empty title="No properties match your search" text="Try widening your price range or removing a few filters." action={{ to: '/properties', label: 'Clear all filters' }} />
            )}

            <Pagination page={data?.page || 1} pages={data?.pages || 1} onChange={(p) => { update({ page: String(p) }); window.scrollTo({ top: 300, behavior: 'smooth' }) }} />
          </div>
        </div>
      </section>

      <AnimatePresence>
        {drawer && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setDrawer(false)} className="fixed inset-0 z-[70] bg-ink/60 backdrop-blur-sm lg:hidden" />
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 30, stiffness: 280 }} className="fixed inset-y-0 left-0 z-[80] w-[88%] max-w-sm overflow-y-auto bg-ivory p-6 lg:hidden">
              <div className="mb-6 flex items-center justify-between">
                <h3 className="text-xl font-bold">Filters</h3>
                <button onClick={() => setDrawer(false)} className="grid h-9 w-9 place-items-center rounded-full bg-ink/5" aria-label="Close filters">✕</button>
              </div>
              {filters}
              <button onClick={() => setDrawer(false)} className="btn-gold mt-6 w-full">Show {data?.total ?? ''} results</button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
