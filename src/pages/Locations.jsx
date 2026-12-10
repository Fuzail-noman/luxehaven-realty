import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApi, usePageTitle } from '../lib/hooks'
import { CITIES } from '../data/site'
import PageHero from '../components/PageHero'
import Img from '../components/Img'
import LazyMap from '../components/LazyMap'
import SectionTitle from '../components/SectionTitle'
import Reveal from '../components/Reveal'

export default function Locations() {
  usePageTitle('Locations')
  const { data } = useApi('/properties', { params: { limit: 100 } })

  const counts = useMemo(() => {
    const m = {}
    ;(data?.data || []).forEach((p) => {
      m[p.address.city] = (m[p.address.city] || 0) + 1
    })
    return m
  }, [data])

  // Extra listing cities that are not in the curated list
  const extra = Object.keys(counts).filter((c) => !CITIES.some((x) => x.name === c))

  return (
    <>
      <PageHero title="Explore America's" highlight="finest cities" subtitle="From Manhattan skylines to Pacific cliffs, discover the neighborhoods where we specialize." crumbs={[{ label: 'Locations' }]} image="1496442226666-8d4d0e62e6e9" />

      <section className="container-x py-20">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {CITIES.map((c, i) => (
            <Reveal key={c.name} delay={(i % 3) * 0.08}>
              <Link to={`/properties?city=${encodeURIComponent(c.name)}`} className="group relative block aspect-[4/3] overflow-hidden rounded-3xl">
                <Img src={`https://images.unsplash.com/photo-${c.img}?auto=format&fit=crop&w=900&q=75`} alt={c.name} className="h-full w-full object-cover transition-transform duration-[1400ms] group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold">{c.state}</p>
                  <h3 className="text-3xl font-bold">{c.name}</h3>
                  <p className="mt-1 text-sm text-white/75">{counts[c.name] ? `${counts[c.name]} active listing${counts[c.name] > 1 ? 's' : ''}` : 'Contact us for private listings'}</p>
                </div>
                <motion.span initial={{ opacity: 0, scale: 0.5 }} whileHover={{ scale: 1.1 }} className="absolute right-5 top-5 grid h-11 w-11 place-items-center rounded-full bg-gold text-ink opacity-0 transition group-hover:opacity-100">↗</motion.span>
              </Link>
            </Reveal>
          ))}
        </div>

        {extra.length > 0 && (
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <span className="text-sm font-semibold text-ink/55">Also available in:</span>
            {extra.map((c) => (
              <Link key={c} to={`/properties?city=${encodeURIComponent(c)}`} className="chip">{c} · {counts[c]}</Link>
            ))}
          </div>
        )}
      </section>

      <section className="bg-sand/60 py-20">
        <div className="container-x">
          <SectionTitle eyebrow="Nationwide Coverage" title="Our listings across the" highlight="United States" center />
          <Reveal><LazyMap properties={data?.data || []} height="h-[480px] sm:h-[560px]" className="shadow-2xl shadow-ink/20" /></Reveal>
        </div>
      </section>
    </>
  )
}
