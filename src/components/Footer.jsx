import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api, { errMsg } from '../lib/api'
import { Logo } from './Icons'
import { SITE } from '../data/site'
import Reveal from './Reveal'
import { Spinner } from './Feedback'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [busy, setBusy] = useState(false)

  const subscribe = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      const res = await api.post('/newsletter', { email })
      toast.success(res.data.message)
      setEmail('')
    } catch (err) {
      toast.error(errMsg(err))
    } finally {
      setBusy(false)
    }
  }

  const col = 'space-y-3 text-sm text-white/65'
  const link = 'transition hover:text-gold'

  return (
    <footer className="relative overflow-hidden bg-ink text-white">
      <div className="absolute -left-32 top-0 h-80 w-80 rounded-full bg-gold/10 blur-3xl" />
      <div className="container-x relative py-16">
        <Reveal className="mb-14 flex flex-col items-start justify-between gap-8 rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur sm:p-10 lg:flex-row lg:items-center">
          <div>
            <h3 className="text-2xl font-bold sm:text-3xl">Get private listings <span className="gold-text italic">first</span></h3>
            <p className="mt-2 text-white/65">Join our list for off-market homes and monthly market insights.</p>
          </div>
          <form onSubmit={subscribe} className="flex w-full max-w-md gap-2">
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Your email address" className="input !rounded-full !border-white/15 !bg-white/10 !text-white placeholder:!text-white/40" />
            <button disabled={busy} className="btn-gold shrink-0">{busy ? <Spinner /> : 'Subscribe'}</button>
          </form>
        </Reveal>

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Logo />
            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              LuxeHaven Realty connects discerning buyers, sellers and renters with exceptional homes across the United States, from coastal estates to city penthouses.
            </p>
            <p className="mt-5 text-sm text-white/65">{SITE.address}</p>
            <p className="mt-2 text-sm"><a className={link} href={`tel:${SITE.phone.replace(/[^+\d]/g, '')}`}>{SITE.phone}</a></p>
            <p className="text-sm"><a className={link} href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
          </div>
          <div>
            <h4 className="mb-4 font-sans text-sm font-semibold uppercase tracking-widest text-gold">Explore</h4>
            <ul className={col}>
              <li><Link className={link} to="/properties?listingType=sale">Homes for Sale</Link></li>
              <li><Link className={link} to="/properties?listingType=rent">Rentals</Link></li>
              <li><Link className={link} to="/map">Map Search</Link></li>
              <li><Link className={link} to="/locations">Locations</Link></li>
              <li><Link className={link} to="/compare">Compare</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-sans text-sm font-semibold uppercase tracking-widest text-gold">Company</h4>
            <ul className={col}>
              <li><Link className={link} to="/about">About Us</Link></li>
              <li><Link className={link} to="/agents">Our Agents</Link></li>
              <li><Link className={link} to="/services">Services</Link></li>
              <li><Link className={link} to="/blog">Journal</Link></li>
              <li><Link className={link} to="/contact">Contact</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 font-sans text-sm font-semibold uppercase tracking-widest text-gold">Resources</h4>
            <ul className={col}>
              <li><Link className={link} to="/mortgage-calculator">Mortgage Calculator</Link></li>
              <li><Link className={link} to="/sell">Sell Your Home</Link></li>
              <li><Link className={link} to="/faq">FAQ</Link></li>
              <li><Link className={link} to="/privacy">Privacy Policy</Link></li>
              <li><Link className={link} to="/terms">Terms of Use</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-white/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} LuxeHaven Realty. All rights reserved.</p>
          <p>Equal Housing Opportunity. Licensed real estate brokerage.</p>
        </div>
      </div>
    </footer>
  )
}
