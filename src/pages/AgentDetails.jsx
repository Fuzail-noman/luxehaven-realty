import { Link, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useApi, usePageTitle } from '../lib/hooks'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import PropertyCard from '../components/PropertyCard'
import CountUp from '../components/CountUp'
import { InquiryForm } from '../components/Forms'
import { Empty, ErrorState, PageLoader } from '../components/Feedback'
import { FaEnvelope, FaPhoneAlt, FaMapMarkerAlt, Stars } from '../components/Icons'

export default function AgentDetails() {
  const { id } = useParams()
  const { data, loading, error, reload } = useApi(`/agents/${id}`)
  const a = data?.data
  usePageTitle(a?.name)

  if (loading) return <PageLoader />
  if (error) return <div className="pb-24 pt-40"><ErrorState message={error} onRetry={reload} /></div>
  if (!a) return <div className="pb-24 pt-40"><Empty title="Agent not found" action={{ to: '/agents', label: 'See all agents' }} /></div>

  return (
    <>
      <section className="relative overflow-hidden bg-ink pb-24 pt-36">
        <div className="absolute -right-20 top-10 h-96 w-96 animate-float rounded-full bg-gold/15 blur-3xl" />
        <div className="container-x relative grid items-center gap-10 lg:grid-cols-[360px_1fr]">
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative mx-auto w-full max-w-sm">
            <Img src={a.photo} alt={a.name} loading="eager" className="aspect-[4/5] w-full rounded-[2rem] object-cover" />
            <div className="absolute -inset-3 -z-10 rounded-[2.4rem] border-2 border-gold/50" />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}>
            <Link to="/agents" className="text-xs font-semibold uppercase tracking-widest text-gold hover:underline">← All agents</Link>
            <h1 className="mt-3 text-4xl font-bold text-white sm:text-6xl">{a.name}</h1>
            <p className="mt-2 text-lg text-gold">{a.title}</p>
            <div className="mt-4 flex flex-wrap items-center gap-4 text-sm text-white/70">
              <span className="flex items-center gap-2"><Stars rating={a.rating} /> {a.rating?.toFixed(1)} ({a.reviewsCount} reviews)</span>
              <span className="flex items-center gap-2"><FaMapMarkerAlt className="text-gold" />{a.city}, {a.state}</span>
            </div>
            <p className="mt-6 max-w-2xl leading-8 text-white/75">{a.bio}</p>
            <div className="mt-8 grid max-w-lg grid-cols-3 gap-4">
              {[[a.experienceYears, 'Years', '+'], [a.salesCount, 'Sales', '+'], [a.reviewsCount, 'Reviews', '']].map(([n, l, s]) => (
                <div key={l} className="rounded-2xl border border-white/10 bg-white/5 p-4 text-center">
                  <p className="font-display text-3xl font-bold text-white"><CountUp to={n || 0} suffix={s} /></p>
                  <p className="text-xs uppercase tracking-wider text-white/55">{l}</p>
                </div>
              ))}
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href={`tel:${a.phone?.replace(/[^+\d]/g, '')}`} className="btn-gold"><FaPhoneAlt /> {a.phone}</a>
              <a href={`mailto:${a.email}`} className="btn-outline"><FaEnvelope /> Email</a>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-x grid gap-12 py-20 lg:grid-cols-[1fr_400px]">
        <div>
          <Reveal className="mb-10 grid gap-6 sm:grid-cols-2">
            <div className="card p-6">
              <h3 className="mb-4 text-lg font-bold">Specialties</h3>
              <div className="flex flex-wrap gap-2">{a.specialties?.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            </div>
            <div className="card p-6">
              <h3 className="mb-4 text-lg font-bold">Languages</h3>
              <div className="flex flex-wrap gap-2">{a.languages?.map((s) => <span key={s} className="chip">{s}</span>)}</div>
            </div>
          </Reveal>
          <h2 className="mb-8 text-3xl font-bold">Active <span className="gold-text italic">listings</span></h2>
          {data.properties?.length ? (
            <div className="grid gap-7 md:grid-cols-2">{data.properties.map((p, i) => <PropertyCard key={p._id} property={p} index={i} />)}</div>
          ) : (
            <Empty title="No active listings right now" text="Contact this advisor for private and upcoming properties." />
          )}
        </div>
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <Reveal className="card p-6">
            <h3 className="mb-1 text-2xl font-bold">Contact {a.name.split(' ')[0]}</h3>
            <p className="mb-5 text-sm text-ink/60">Typically replies within a few hours.</p>
            <InquiryForm type="general" subject={`Inquiry for ${a.name}`} defaultMessage={`Hi ${a.name.split(' ')[0]}, I'd love to learn more about your listings.`} />
          </Reveal>
        </aside>
      </section>
    </>
  )
}
