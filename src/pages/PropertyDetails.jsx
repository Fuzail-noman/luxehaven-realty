import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import { useApi, usePageTitle } from '../lib/hooks'
import { coordsOf, formatDate, fullAddress, money, number, priceLabel, typeLabel } from '../lib/format'
import Gallery from '../components/Gallery'
import LazyMap from '../components/LazyMap'
import MortgageCalc from '../components/MortgageCalc'
import PropertyCard from '../components/PropertyCard'
import Img from '../components/Img'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import { InquiryForm, TourForm } from '../components/Forms'
import { Empty, ErrorState, PageLoader } from '../components/Feedback'
import { FaBed, FaBath, FaRulerCombined, FaCar, FaHeart, FaRegHeart, FaMapMarkerAlt, FaPhoneAlt, Stars } from '../components/Icons'
import { useShortlist } from '../context/ShortlistContext'

function Fact({ icon, label, value }) {
  return (
    <div className="flex flex-col items-center rounded-2xl bg-sand/70 px-4 py-5 text-center">
      <span className="mb-2 text-xl text-gold-600">{icon}</span>
      <span className="font-display text-xl font-bold">{value}</span>
      <span className="text-xs font-medium uppercase tracking-wider text-ink/55">{label}</span>
    </div>
  )
}

export default function PropertyDetails() {
  const { slug } = useParams()
  const { data, loading, error, reload } = useApi(`/properties/${slug}`)
  const { isFavorite, toggleFavorite, isCompared, toggleCompare } = useShortlist()
  const [tab, setTab] = useState('tour')
  const p = data?.data
  usePageTitle(p?.title)

  if (loading) return <PageLoader />
  if (error) return <div className="pt-40 pb-24"><ErrorState message={error} onRetry={reload} /></div>
  if (!p) return <div className="pt-40 pb-24"><Empty title="Property not found" action={{ to: '/properties', label: 'Browse properties' }} /></div>

  const coords = coordsOf(p)
  const agent = p.agent
  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) await navigator.share({ title: p.title, url })
      else {
        await navigator.clipboard.writeText(url)
        toast.success('Link copied to clipboard')
      }
    } catch {
      /* cancelled */
    }
  }

  const rows = [
    ['Property type', typeLabel(p.propertyType)],
    ['Listing', p.listingType === 'rent' ? 'For rent' : 'For sale'],
    ['Status', typeLabel(p.status)],
    p.yearBuilt && ['Year built', p.yearBuilt],
    ['Living area', `${number(p.areaSqFt)} sqft`],
    p.lotSizeSqFt > 0 && ['Lot size', `${number(p.lotSizeSqFt)} sqft`],
    p.listingType === 'sale' && p.areaSqFt && ['Price / sqft', money(p.pricePerSqFt)],
    p.garage > 0 && ['Garage', `${p.garage} car${p.garage > 1 ? 's' : ''}`],
    p.hoaMonthly > 0 && ['HOA fees', `${money(p.hoaMonthly)}/mo`],
    p.propertyTaxYearly > 0 && ['Property tax', `${money(p.propertyTaxYearly)}/yr`],
    ['Listed', formatDate(p.createdAt)],
  ].filter(Boolean)

  return (
    <>
      <section className="bg-ink pb-24 pt-28">
        <div className="container-x">
          <nav className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-widest text-white/55">
            <Link to="/" className="hover:text-gold">Home</Link><span className="text-gold">/</span>
            <Link to="/properties" className="hover:text-gold">Properties</Link><span className="text-gold">/</span>
            <span className="text-white">{p.address.city}</span>
          </nav>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl">
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold uppercase tracking-wider text-ink">For {p.listingType === 'rent' ? 'Rent' : 'Sale'}</span>
                <span className="rounded-full border border-white/25 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white/80">{typeLabel(p.propertyType)}</span>
                {p.status !== 'active' && <span className="rounded-full bg-red-500 px-3 py-1 text-xs font-bold uppercase text-white">{p.status}</span>}
              </div>
              <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl">{p.title}</h1>
              <p className="mt-3 flex items-center gap-2 text-white/70"><FaMapMarkerAlt className="text-gold" />{fullAddress(p)}</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }} className="flex flex-col items-start gap-4 lg:items-end">
              <p className="font-display text-4xl font-bold text-gold sm:text-5xl">{priceLabel(p)}</p>
              <div className="flex gap-2">
                <button onClick={() => toggleFavorite(p._id)} className="btn-outline btn-sm">{isFavorite(p._id) ? <FaHeart className="text-red-400" /> : <FaRegHeart />} {isFavorite(p._id) ? 'Saved' : 'Save'}</button>
                <button onClick={() => toggleCompare(p._id)} className={`btn-sm btn ${isCompared(p._id) ? 'bg-gold text-ink' : 'border border-white/40 text-white hover:bg-white hover:text-ink'}`}>⇄ {isCompared(p._id) ? 'In compare' : 'Compare'}</button>
                <button onClick={share} className="btn-outline btn-sm">Share</button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="container-x -mt-14">
        <Reveal y={20}><Gallery images={p.images} title={p.title} /></Reveal>
      </div>

      <div className="container-x grid gap-10 py-14 lg:grid-cols-[1fr_400px]">
        <div className="min-w-0 space-y-14">
          <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {p.propertyType !== 'land' && <StaggerItem><Fact icon={<FaBed />} label="Bedrooms" value={p.bedrooms} /></StaggerItem>}
            {p.propertyType !== 'land' && <StaggerItem><Fact icon={<FaBath />} label="Bathrooms" value={p.bathrooms} /></StaggerItem>}
            <StaggerItem><Fact icon={<FaRulerCombined />} label="Square feet" value={number(p.areaSqFt)} /></StaggerItem>
            {p.garage > 0 ? <StaggerItem><Fact icon={<FaCar />} label="Garage" value={p.garage} /></StaggerItem> : p.yearBuilt ? <StaggerItem><Fact icon="◆" label="Built" value={p.yearBuilt} /></StaggerItem> : null}
          </Stagger>

          <Reveal>
            <h2 className="mb-4 text-3xl font-bold">About this property</h2>
            <div className="prose-lux">{p.description.split('\n\n').map((para, i) => <p key={i}>{para}</p>)}</div>
          </Reveal>

          {p.amenities?.length > 0 && (
            <Reveal>
              <h2 className="mb-5 text-3xl font-bold">Features &amp; amenities</h2>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {p.amenities.map((a) => (
                  <div key={a} className="flex items-center gap-3 rounded-xl bg-white p-4 shadow-sm">
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-gold/20 text-xs text-gold-600">✓</span>
                    <span className="text-sm font-medium">{a}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          <Reveal>
            <h2 className="mb-5 text-3xl font-bold">Property details</h2>
            <div className="card divide-y divide-ink/5 overflow-hidden">
              {rows.map(([k, v], i) => (
                <div key={k} className={`flex justify-between px-6 py-3.5 text-sm ${i % 2 ? 'bg-sand/30' : ''}`}>
                  <span className="text-ink/60">{k}</span><span className="font-semibold">{v}</span>
                </div>
              ))}
            </div>
          </Reveal>

          {coords && (
            <Reveal>
              <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                <div>
                  <h2 className="text-3xl font-bold">Location</h2>
                  <p className="mt-1 text-sm text-ink/60">{fullAddress(p)}{p.address.neighborhood ? ` · ${p.address.neighborhood}` : ''}</p>
                </div>
                <div className="flex gap-2">
                  <a className="btn-dark btn-sm" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/dir/?api=1&destination=${coords.lat},${coords.lng}`}>Get directions</a>
                  <a className="btn-outline-dark btn-sm" target="_blank" rel="noreferrer" href={`https://www.google.com/maps/@?api=1&map_action=pano&viewpoint=${coords.lat},${coords.lng}`}>Street view</a>
                </div>
              </div>
              <LazyMap properties={[p]} single height="h-[400px] sm:h-[460px]" className="shadow-xl" />
            </Reveal>
          )}

          {p.listingType === 'sale' && (
            <Reveal>
              <h2 className="mb-5 text-3xl font-bold">Mortgage estimate</h2>
              <div className="card p-6 sm:p-8"><MortgageCalc defaultPrice={p.price} defaultTax={p.propertyTaxYearly} defaultHoa={p.hoaMonthly} /></div>
            </Reveal>
          )}
        </div>

        <aside className="space-y-6 lg:sticky lg:top-28 lg:self-start">
          {agent && (
            <Reveal className="card p-6">
              <div className="flex items-center gap-4">
                <Img src={agent.photo} alt={agent.name} className="h-20 w-20 rounded-2xl object-cover ring-2 ring-gold" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-widest text-gold-600">Listing agent</p>
                  <Link to={`/agents/${agent._id}`} className="font-display text-xl font-bold hover:text-gold-600">{agent.name}</Link>
                  <div className="flex items-center gap-2 text-xs text-ink/60"><Stars rating={agent.rating} className="text-gold" />{agent.rating}</div>
                </div>
              </div>
              <a href={`tel:${agent.phone?.replace(/[^+\d]/g, '')}`} className="btn-dark mt-5 w-full"><FaPhoneAlt /> {agent.phone}</a>
            </Reveal>
          )}

          <Reveal className="card p-6">
            <div className="mb-5 grid grid-cols-2 gap-1 rounded-full bg-sand p-1 text-sm font-semibold">
              {[['tour', 'Schedule a tour'], ['ask', 'Ask a question']].map(([k, l]) => (
                <button key={k} onClick={() => setTab(k)} className={`rounded-full py-2.5 transition ${tab === k ? 'bg-ink text-white shadow' : 'text-ink/60'}`}>{l}</button>
              ))}
            </div>
            {tab === 'tour' ? (
              <TourForm propertyId={p._id} />
            ) : (
              <InquiryForm propertyId={p._id} defaultMessage={`I'm interested in ${p.title} (${fullAddress(p)}). Please send me more information.`} buttonLabel="Send inquiry" />
            )}
          </Reveal>
        </aside>
      </div>

      {data.similar?.length > 0 && (
        <section className="bg-sand/60 py-20">
          <div className="container-x">
            <h2 className="mb-10 text-3xl font-bold sm:text-4xl">Similar <span className="gold-text italic">properties</span></h2>
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {data.similar.map((s, i) => <PropertyCard key={s._id} property={s} index={i} />)}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
