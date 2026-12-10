import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useApi, usePageTitle } from '../lib/hooks'
import { FAQS, SERVICES, SITE, VALUES } from '../data/site'
import PageHero from '../components/PageHero'
import SectionTitle from '../components/SectionTitle'
import Reveal, { Stagger, StaggerItem } from '../components/Reveal'
import CountUp from '../components/CountUp'
import Img from '../components/Img'
import LazyMap from '../components/LazyMap'
import MortgageCalc from '../components/MortgageCalc'
import { AgentCard } from '../components/Cards'
import { InquiryForm } from '../components/Forms'
import { SERVICE_ICONS, FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from '../components/Icons'

const u = (id, w = 1200) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`

export function About() {
  usePageTitle('About Us')
  const agents = useApi('/agents')
  return (
    <>
      <PageHero title="Redefining how America" highlight="finds home" subtitle="LuxeHaven Realty pairs old-fashioned service with modern technology for buyers, sellers and renters nationwide." crumbs={[{ label: 'About' }]} image="1486406146926-c627a92ad1ab" />
      <section className="container-x grid items-center gap-14 py-24 lg:grid-cols-2">
        <Reveal x={-40} y={0}>
          <Img src={u('1560518883-ce09059eeffa')} alt="Our team" className="aspect-[5/4] w-full rounded-[2rem] object-cover shadow-2xl" />
        </Reveal>
        <div>
          <SectionTitle eyebrow="Our Story" title="Built on trust, driven by" highlight="results" text="Founded in New York and now serving more than a dozen major U.S. markets, LuxeHaven started with a simple belief: a home purchase should feel exciting, not exhausting. Every advisor on our team lives in the neighborhoods they sell, so you get real local insight, honest pricing and calm, expert negotiation." />
          <div className="grid grid-cols-3 gap-4">
            {[[15, '+', 'Years'], [2400, '+', 'Homes sold'], [98, '%', 'Satisfaction']].map(([n, s, l]) => (
              <div key={l} className="rounded-2xl bg-sand p-4 text-center">
                <p className="font-display text-3xl font-bold text-gold-600"><CountUp to={n} suffix={s} /></p>
                <p className="text-xs font-semibold uppercase tracking-wider text-ink/55">{l}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-ink py-24">
        <div className="container-x">
          <SectionTitle eyebrow="Our Values" title="What we" highlight="stand for" center light />
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {VALUES.map((v, i) => (
              <StaggerItem key={v.title}>
                <div className="glass h-full rounded-3xl p-7 transition hover:-translate-y-1 hover:border-gold/50">
                  <span className="font-display text-4xl font-bold text-gold">0{i + 1}</span>
                  <h3 className="mt-4 text-xl font-bold text-white">{v.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-white/65">{v.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
      <section className="container-x py-24">
        <SectionTitle eyebrow="Leadership" title="The team behind" highlight="LuxeHaven" center />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {agents.data?.data?.slice(0, 4).map((a, i) => <AgentCard key={a._id} agent={a} index={i} />)}
        </div>
      </section>
    </>
  )
}

export function Services() {
  usePageTitle('Services')
  return (
    <>
      <PageHero title="Full-service" highlight="real estate" subtitle="Everything you need to buy, sell, rent or invest, under one roof." crumbs={[{ label: 'Services' }]} image="1560520653-9e0e4c89eb11" />
      <section className="container-x py-24">
        <Stagger className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((s) => {
            const Icon = SERVICE_ICONS[s.icon]
            return (
              <StaggerItem key={s.title}>
                <div className="card group h-full p-8 transition duration-500 hover:-translate-y-2 hover:shadow-2xl">
                  <span className="mb-6 grid h-14 w-14 place-items-center rounded-2xl bg-ink text-xl text-gold transition group-hover:rotate-6 group-hover:bg-gold group-hover:text-ink"><Icon /></span>
                  <h3 className="text-2xl font-bold">{s.title}</h3>
                  <p className="mt-3 leading-7 text-ink/65">{s.text}</p>
                </div>
              </StaggerItem>
            )
          })}
        </Stagger>
        <Reveal className="mt-16 rounded-3xl bg-ink p-10 text-center sm:p-14">
          <h3 className="text-3xl font-bold text-white sm:text-4xl">Not sure where to start?</h3>
          <p className="mx-auto mt-3 max-w-xl text-white/70">Book a free consultation and we will map out a plan for your goals.</p>
          <Link to="/contact" className="btn-gold mt-7">Talk to an advisor</Link>
        </Reveal>
      </section>
    </>
  )
}

export function Sell() {
  usePageTitle('Sell Your Home')
  const [f, setF] = useState({ address: '', type: 'House', beds: '3', timeline: 'Within 3 months' })
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  return (
    <>
      <PageHero title="Sell for" highlight="more" subtitle="Get a complimentary valuation and a tailored marketing plan from a top local advisor." crumbs={[{ label: 'Sell' }]} image="1600596542815-ffad4c1539a9" />
      <section className="container-x grid gap-14 py-24 lg:grid-cols-[1fr_480px]">
        <div>
          <SectionTitle eyebrow="Why sell with us" title="Marketing that makes homes" highlight="unforgettable" />
          <Stagger className="space-y-4">
            {[['Editorial photography & cinematic video', 'Every listing is shot by professionals and presented like a magazine feature.'], ['Global & private exposure', 'Reach qualified buyers through our private network and national syndication.'], ['Data-driven pricing', 'Comparable sales and live demand data set a price that attracts strong offers.'], ['White-glove closing', 'We handle negotiations, inspections and paperwork so you stay stress-free.']].map(([t, d], i) => (
              <StaggerItem key={t}>
                <div className="card flex gap-5 p-6">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-gold font-display text-lg font-bold text-ink">{i + 1}</span>
                  <div><h3 className="text-lg font-bold">{t}</h3><p className="mt-1 text-sm leading-6 text-ink/65">{d}</p></div>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
        <Reveal className="card h-fit p-7 lg:sticky lg:top-28">
          <h3 className="mb-1 text-2xl font-bold">Free home valuation</h3>
          <p className="mb-5 text-sm text-ink/60">Tell us about your property and we will respond within one business day.</p>
          <div className="mb-4 space-y-3">
            <input className="input" placeholder="Property address" value={f.address} onChange={set('address')} />
            <div className="grid grid-cols-3 gap-3">
              <select className="input" value={f.type} onChange={set('type')}>{['House', 'Condo', 'Villa', 'Townhouse', 'Land'].map((t) => <option key={t}>{t}</option>)}</select>
              <select className="input" value={f.beds} onChange={set('beds')}>{['1', '2', '3', '4', '5+'].map((t) => <option key={t} value={t}>{t} bd</option>)}</select>
              <select className="input" value={f.timeline} onChange={set('timeline')}>{['ASAP', 'Within 3 months', '3–6 months', 'Just curious'].map((t) => <option key={t}>{t}</option>)}</select>
            </div>
          </div>
          <InquiryForm type="valuation" subject="Home valuation request" buttonLabel="Request valuation" extra={() => `Valuation request: ${f.address || 'address not given'} · ${f.type} · ${f.beds} bd · Timeline: ${f.timeline}`} />
        </Reveal>
      </section>
    </>
  )
}

export function Contact() {
  usePageTitle('Contact')
  return (
    <>
      <PageHero title="Let's start a" highlight="conversation" subtitle="Questions about a listing, selling or relocating? We reply within one business day." crumbs={[{ label: 'Contact' }]} image="1497366216548-37526070297c" />
      <section className="container-x grid gap-10 py-24 lg:grid-cols-[1fr_1.2fr]">
        <Reveal className="space-y-5">
          {[[FaMapMarkerAlt, 'Visit us', SITE.address], [FaPhoneAlt, 'Call us', SITE.phone], [FaEnvelope, 'Email us', SITE.email]].map(([Icon, t, v]) => (
            <div key={t} className="card flex items-center gap-5 p-6">
              <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-ink text-gold"><Icon /></span>
              <div><p className="text-xs font-semibold uppercase tracking-widest text-gold-600">{t}</p><p className="font-semibold">{v}</p></div>
            </div>
          ))}
          <div className="card p-6">
            <h3 className="mb-3 text-lg font-bold">Office hours</h3>
            {SITE.hours.map(([d, h]) => <div key={d} className="flex justify-between border-b border-ink/5 py-2 text-sm last:border-0"><span className="text-ink/60">{d}</span><span className="font-semibold">{h}</span></div>)}
          </div>
        </Reveal>
        <Reveal className="card p-7 sm:p-9">
          <h3 className="mb-6 text-2xl font-bold">Send us a message</h3>
          <InquiryForm showSubject buttonLabel="Send message" />
        </Reveal>
      </section>
      <section className="container-x pb-24">
        <LazyMap properties={[{ _id: 'hq', title: 'LuxeHaven Realty HQ', slug: '', images: [u('1486406146926-c627a92ad1ab', 600)], listingType: 'sale', price: 0, bedrooms: 0, bathrooms: 0, areaSqFt: 0, address: { city: 'New York', state: 'NY' }, location: { coordinates: [SITE.hq.lng, SITE.hq.lat] } }]} single height="h-[380px]" className="shadow-xl" />
      </section>
    </>
  )
}

export function FAQ() {
  usePageTitle('FAQ')
  const [open, setOpen] = useState(0)
  const [cat, setCat] = useState('All')
  const cats = ['All', ...new Set(FAQS.map((f) => f.cat))]
  const list = FAQS.filter((f) => cat === 'All' || f.cat === cat)
  return (
    <>
      <PageHero title="Frequently asked" highlight="questions" subtitle="Quick answers about buying, selling and renting." crumbs={[{ label: 'FAQ' }]} image="1556761175-5973dc0f32e7" />
      <section className="container-x max-w-3xl py-20">
        <div className="mb-8 flex flex-wrap justify-center gap-2">
          {cats.map((c) => <button key={c} onClick={() => { setCat(c); setOpen(0) }} className={`chip ${cat === c ? 'chip-active' : ''}`}>{c}</button>)}
        </div>
        <div className="space-y-3">
          {list.map((f, i) => (
            <div key={f.q} className="card overflow-hidden">
              <button onClick={() => setOpen(open === i ? -1 : i)} className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-semibold">
                {f.q}
                <motion.span animate={{ rotate: open === i ? 45 : 0 }} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gold/20 text-lg text-gold-600">+</motion.span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }} className="overflow-hidden">
                    <p className="px-6 pb-6 leading-7 text-ink/70">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </section>
    </>
  )
}

export function MortgagePage() {
  usePageTitle('Mortgage Calculator')
  return (
    <>
      <PageHero title="Mortgage" highlight="calculator" subtitle="Estimate your monthly payment with taxes, insurance and HOA." crumbs={[{ label: 'Mortgage Calculator' }]} image="1554224155-6726b3ff858f" />
      <section className="container-x py-20"><div className="card p-6 sm:p-10"><MortgageCalc defaultPrice={1500000} showSchedule /></div></section>
    </>
  )
}

function Legal({ title, children }) {
  usePageTitle(title)
  return (
    <>
      <PageHero compact title={title} crumbs={[{ label: title }]} image="1450101499163-c8848c66ca85" />
      <section className="container-x max-w-3xl py-16"><div className="prose-lux">{children}</div></section>
    </>
  )
}

export const Privacy = () => (
  <Legal title="Privacy Policy">
    <p>LuxeHaven Realty respects your privacy. We collect only the information you provide through our forms (name, email, phone, messages and tour requests) and basic account details if you register.</p>
    <p>We use this information to respond to inquiries, schedule tours, and improve our service. We do not sell your personal information. Passwords are stored in hashed form and sessions use secure tokens.</p>
    <p>You may request access to or deletion of your data at any time by contacting {SITE.email}.</p>
  </Legal>
)

export const Terms = () => (
  <Legal title="Terms of Use">
    <p>By using this website you agree to these terms. Listing information is provided for general information and may change without notice; always verify details with your advisor before making decisions.</p>
    <p>Mortgage and valuation tools are estimates only and are not financial advice. LuxeHaven Realty is not liable for losses arising from reliance on website content.</p>
    <p>Equal Housing Opportunity. For questions, contact {SITE.email}.</p>
  </Legal>
)
