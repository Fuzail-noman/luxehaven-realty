import { useRef, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useApi, usePageTitle } from '../lib/hooks'
import { CITIES, STEPS } from '../data/site'
import Img from '../components/Img'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import SectionTitle from '../components/SectionTitle'
import PropertyCard from '../components/PropertyCard'
import { AgentCard, BlogCard, TestimonialSlider } from '../components/Cards'
import { CardSkeleton } from '../components/Feedback'
import CountUp from '../components/CountUp'
import LazyMap from '../components/LazyMap'
import { Marquee } from '../components/Utility'
import { typeLabel } from '../lib/format'

const u = (id, w = 900) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

const TYPES = [
  { key: 'house', img: '1564013799919-ab600027ffc6' },
  { key: 'villa', img: '1512917774080-9991f1c4c750' },
  { key: 'penthouse', img: '1545324418-cc1a3fa10c00' },
  { key: 'townhouse', img: '1523217582562-09d0def993a6' },
  { key: 'apartment', img: '1522708323590-d24dbb6b0267' },
  { key: 'land', img: '1500382017468-9049fed747ef' },
]

const WHY = [
  { t: 'Private Listings', d: 'Access off-market and pre-market homes you will not find on public portals.', i: '🔑' },
  { t: 'Expert Advisors', d: 'Seasoned local agents with deep knowledge of every neighborhood we serve.', i: '🏛️' },
  { t: 'Virtual & In-Person Tours', d: 'See homes on your schedule, in person or through immersive video walkthroughs.', i: '🎥' },
  { t: 'Seamless Closing', d: 'Lenders, attorneys and inspectors coordinated by one dedicated concierge.', i: '🤝' },
]

function Hero() {
  const navigate = useNavigate()
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  const [f, setF] = useState({ listingType: 'sale', q: '', propertyType: '', maxPrice: '' })

  const submit = (e) => {
    e.preventDefault()
    const p = new URLSearchParams()
    Object.entries(f).forEach(([k, v]) => v && p.set(k, v))
    navigate(`/properties?${p.toString()}`)
  }

  const words = ['Find', 'a', 'home', 'that', 'feels', 'like', 'a', 'masterpiece.']

  return (
    <section ref={ref} className="relative isolate flex min-h-screen items-center overflow-hidden bg-ink pb-24 pt-32">
      <motion.div style={{ y }} className="absolute inset-0 -z-20">
        <Img src={u('1613490493576-7fde63acd811', 2000)} alt="" loading="eager" className="h-[115%] w-full animate-kenburns object-cover" />
      </motion.div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/75 via-ink/45 to-ink" />
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top_left,rgba(200,164,93,0.22),transparent_55%)]" />
      <div className="absolute -left-20 top-1/3 -z-10 h-72 w-72 animate-float rounded-full bg-gold/20 blur-3xl" />
      <div className="absolute -right-10 bottom-20 -z-10 h-96 w-96 animate-float-slow rounded-full bg-navy-2/60 blur-3xl" />

      <motion.div style={{ opacity: fade }} className="container-x">
        <motion.span initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="eyebrow !text-gold">
          Luxury Real Estate · United States
        </motion.span>

        <h1 className="max-w-4xl text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
          {words.map((w, i) => (
            <span key={i} className="mr-[0.28em] inline-block overflow-hidden align-bottom">
              <motion.span
                initial={{ y: '110%', rotate: 4 }}
                animate={{ y: 0, rotate: 0 }}
                transition={{ duration: 0.9, delay: 0.35 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
                className={`inline-block ${w === 'masterpiece.' ? 'gold-text italic' : ''}`}
              >
                {w}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.2, duration: 0.8 }} className="mt-6 max-w-xl text-lg leading-8 text-white/75">
          Explore estates, penthouses and city residences from coast to coast, curated by advisors who treat every move as personal.
        </motion.p>

        <motion.form
          onSubmit={submit}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.35, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="glass mt-10 max-w-5xl rounded-3xl p-3 shadow-2xl shadow-ink/40 sm:p-4"
        >
          <div className="mb-3 flex gap-2 px-1">
            {[['sale', 'Buy'], ['rent', 'Rent']].map(([v, l]) => (
              <button type="button" key={v} onClick={() => setF({ ...f, listingType: v })} className={`relative rounded-full px-6 py-2 text-sm font-semibold transition ${f.listingType === v ? 'text-ink' : 'text-white/70 hover:text-white'}`}>
                {f.listingType === v && <motion.span layoutId="hero-tab" className="absolute inset-0 rounded-full bg-gold" />}
                <span className="relative">{l}</span>
              </button>
            ))}
          </div>
          <div className="grid gap-3 md:grid-cols-[1.6fr_1fr_1fr_auto]">
            <input value={f.q} onChange={(e) => setF({ ...f, q: e.target.value })} placeholder="City, neighborhood or ZIP" className="input !border-transparent" />
            <select value={f.propertyType} onChange={(e) => setF({ ...f, propertyType: e.target.value })} className="input !border-transparent">
              <option value="">Any type</option>
              {TYPES.map((t) => <option key={t.key} value={t.key}>{typeLabel(t.key)}</option>)}
            </select>
            <select value={f.maxPrice} onChange={(e) => setF({ ...f, maxPrice: e.target.value })} className="input !border-transparent">
              <option value="">Any price</option>
              {(f.listingType === 'rent' ? [3000, 5000, 8000, 12000] : [1500000, 3000000, 6000000, 10000000]).map((p) => (
                <option key={p} value={p}>Up to ${p.toLocaleString()}</option>
              ))}
            </select>
            <button className="btn-gold !rounded-xl !px-8">Search</button>
          </div>
        </motion.form>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm text-white/70">
          <span className="flex items-center gap-2"><span className="text-gold">★</span> 4.9 average client rating</span>
          <span className="flex items-center gap-2"><span className="text-gold">◆</span> Private & off-market access</span>
          <span className="flex items-center gap-2"><span className="text-gold">✦</span> Licensed nationwide advisors</span>
        </motion.div>
      </motion.div>

      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 1.8 }} className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 sm:block">
        <div className="flex h-10 w-6 justify-center rounded-full border-2 border-white/40 pt-2"><span className="h-2 w-1 rounded-full bg-gold" /></div>
      </motion.div>
    </section>
  )
}

export default function Home() {
  usePageTitle('')
  const featured = useApi('/properties', { params: { featured: 'true', limit: 6 } })
  const rentals = useApi('/properties', { params: { listingType: 'rent', limit: 3 } })
  const all = useApi('/properties', { params: { limit: 100 } })
  const agents = useApi('/agents')
  const tests = useApi('/testimonials')
  const posts = useApi('/blog', { params: { limit: 3 } })
  const stats = useApi('/stats')
  const s = stats.data?.data

  return (
    <>
      <Hero />

      <section className="overflow-hidden bg-ink py-8">
        <Marquee items={CITIES.map((c) => `${c.name}, ${c.state}`)} />
      </section>

      {/* Featured */}
      <section className="py-24">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionTitle eyebrow="Featured Collection" title="Homes that define" highlight="extraordinary" text="Hand-selected residences chosen for design, location and lasting value." className="!mb-0" />
            <Reveal><Link to="/properties" className="btn-dark">View all properties →</Link></Reveal>
          </div>
          <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {featured.loading ? <CardSkeleton count={3} /> : featured.data?.data?.map((p, i) => <PropertyCard key={p._id} property={p} index={i} />)}
          </div>
          {featured.error && <p className="mt-6 text-center text-sm text-red-600">{featured.error}</p>}
        </div>
      </section>

      {/* Property types */}
      <section className="bg-sand/60 py-24">
        <div className="container-x">
          <SectionTitle eyebrow="Browse by Type" title="Whatever your" highlight="lifestyle" center />
          <Stagger className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:gap-6">
            {TYPES.map((t) => (
              <StaggerItem key={t.key}>
                <Link to={`/properties?propertyType=${t.key}`} className="group relative block aspect-[4/3] overflow-hidden rounded-3xl">
                  <Img src={u(t.img)} alt={typeLabel(t.key)} className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/20 to-transparent transition group-hover:from-ink/90" />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-5 text-white">
                    <h3 className="text-2xl font-bold">{typeLabel(t.key)}{t.key === 'land' ? '' : 's'}</h3>
                    <span className="grid h-10 w-10 -translate-x-2 place-items-center rounded-full bg-gold text-ink opacity-0 transition duration-500 group-hover:translate-x-0 group-hover:opacity-100">→</span>
                  </div>
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Why us */}
      <section className="py-24">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <Reveal x={-40} y={0} className="relative">
            <div className="relative overflow-hidden rounded-[2rem]">
              <Img src={u('1600607687939-ce8a6c25118c', 1200)} alt="Luxury interior" className="aspect-[4/5] w-full object-cover" />
            </div>
            <motion.div animate={{ y: [0, -14, 0] }} transition={{ repeat: Infinity, duration: 5, ease: 'easeInOut' }} className="card absolute -bottom-8 -right-4 max-w-[250px] p-5 sm:-right-8">
              <p className="font-display text-4xl font-bold text-gold-600">98%</p>
              <p className="mt-1 text-sm text-ink/65">of clients would recommend LuxeHaven to a friend.</p>
            </motion.div>
            <div className="absolute -left-4 -top-4 -z-10 h-full w-full rounded-[2rem] border-2 border-gold/50" />
          </Reveal>
          <div>
            <SectionTitle eyebrow="Why LuxeHaven" title="A higher standard of" highlight="real estate" text="We combine local expertise, discreet service and modern technology to make every step effortless." />
            <Stagger className="grid gap-5 sm:grid-cols-2">
              {WHY.map((w) => (
                <StaggerItem key={w.t}>
                  <div className="card h-full p-6 transition hover:-translate-y-1 hover:shadow-xl">
                    <span className="mb-4 grid h-12 w-12 place-items-center rounded-2xl bg-gold/15 text-2xl">{w.i}</span>
                    <h3 className="text-lg font-bold">{w.t}</h3>
                    <p className="mt-2 text-sm leading-6 text-ink/65">{w.d}</p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="relative isolate overflow-hidden bg-ink py-20">
        <Img src={u('1486406146926-c627a92ad1ab', 1900)} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-ink via-ink/80 to-ink" />
        <div className="container-x grid grid-cols-2 gap-10 text-center lg:grid-cols-4">
          {[
            { to: s?.properties ?? 21, label: 'Active Listings', suffix: '' },
            { to: s?.cities ?? 18, label: 'U.S. Cities', suffix: '' },
            { to: s?.agents ?? 8, label: 'Expert Advisors', suffix: '' },
            { to: Math.max(Math.round((s?.portfolioValue ?? 1.2e8) / 1e6), 1), label: 'In Listings', prefix: '$', suffix: 'M+' },
          ].map((x, i) => (
            <Reveal key={x.label} delay={i * 0.1}>
              <p className="font-display text-5xl font-bold text-white sm:text-6xl"><CountUp to={x.to} prefix={x.prefix} suffix={x.suffix} /></p>
              <p className="mt-2 text-sm font-semibold uppercase tracking-[0.2em] text-gold">{x.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Map teaser */}
      <section className="py-24">
        <div className="container-x">
          <SectionTitle eyebrow="Explore the Map" title="Every listing," highlight="pinned" text="See exactly where each home sits across the country, switch to satellite and open any pin to preview it." center />
          <Reveal>
            <LazyMap properties={all.data?.data || []} height="h-[460px] sm:h-[560px]" className="shadow-2xl shadow-ink/20" />
          </Reveal>
          <Reveal className="mt-8 text-center"><Link to="/map" className="btn-dark">Open full map search →</Link></Reveal>
        </div>
      </section>

      {/* Rentals */}
      {rentals.data?.data?.length > 0 && (
        <section className="bg-sand/60 py-24">
          <div className="container-x">
            <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
              <SectionTitle eyebrow="Premium Rentals" title="Live in luxury," highlight="without the commitment" className="!mb-0" />
              <Reveal><Link to="/properties?listingType=rent" className="btn-outline-dark">Browse rentals →</Link></Reveal>
            </div>
            <div className="mt-12 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
              {rentals.data.data.map((p, i) => <PropertyCard key={p._id} property={p} index={i} />)}
            </div>
          </div>
        </section>
      )}

      {/* How it works */}
      <section className="py-24">
        <div className="container-x">
          <SectionTitle eyebrow="How It Works" title="From first look to" highlight="front door" center />
          <div className="relative grid gap-8 md:grid-cols-4">
            <div className="absolute left-[12%] right-[12%] top-8 hidden h-px bg-gradient-to-r from-transparent via-gold to-transparent md:block" />
            {STEPS.map((st, i) => (
              <Reveal key={st.n} delay={i * 0.12} className="relative text-center">
                <div className="relative mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-ink font-display text-xl font-bold text-gold shadow-xl ring-8 ring-ivory">{st.n}</div>
                <h3 className="text-xl font-bold">{st.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink/65">{st.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Agents */}
      <section className="bg-sand/60 py-24">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionTitle eyebrow="Our Advisors" title="Meet the people behind" highlight="your move" className="!mb-0" />
            <Reveal><Link to="/agents" className="btn-outline-dark">All agents →</Link></Reveal>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {agents.data?.data?.slice(0, 4).map((a, i) => <AgentCard key={a._id} agent={a} index={i} />)}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="relative isolate overflow-hidden bg-ink py-24">
        <div className="absolute left-1/2 top-0 -z-10 h-72 w-72 -translate-x-1/2 rounded-full bg-gold/15 blur-3xl" />
        <div className="container-x">
          <SectionTitle eyebrow="Client Stories" title="Trusted by families" highlight="nationwide" center light />
          <TestimonialSlider items={tests.data?.data || []} />
        </div>
      </section>

      {/* Blog */}
      <section className="py-24">
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionTitle eyebrow="The Journal" title="Insights for" highlight="smarter moves" className="!mb-0" />
            <Reveal><Link to="/blog" className="btn-outline-dark">All articles →</Link></Reveal>
          </div>
          <div className="mt-12 grid gap-7 md:grid-cols-3">
            {posts.data?.data?.map((p, i) => <BlogCard key={p._id} post={p} index={i} />)}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-4 pb-24">
        <Reveal className="container-x relative isolate overflow-hidden rounded-[2.5rem] bg-ink px-6 py-20 text-center sm:px-16">
          <Img src={u('1512917774080-9991f1c4c750', 1800)} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-30" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-ink/90 via-ink/70 to-gold/20" />
          <h2 className="mx-auto max-w-3xl text-4xl font-bold text-white sm:text-5xl">Ready to find your <span className="gold-text italic">haven</span>?</h2>
          <p className="mx-auto mt-5 max-w-xl text-white/75">Speak with an advisor today for a private consultation. No pressure, just expertise.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn-gold">Book a consultation</Link>
            <Link to="/sell" className="btn-outline">Sell your home</Link>
          </div>
        </Reveal>
      </section>
    </>
  )
}
