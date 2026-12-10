import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { usePageTitle } from '../lib/hooks'

export default function NotFound() {
  usePageTitle('Page not found')
  return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden bg-ink px-4 text-center">
      <div className="absolute left-1/2 top-1/3 h-96 w-96 -translate-x-1/2 animate-float rounded-full bg-gold/15 blur-3xl" />
      <div className="relative">
        <motion.p initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="gold-text font-display text-[8rem] font-bold leading-none sm:text-[12rem]">404</motion.p>
        <h1 className="text-3xl font-bold text-white">This page has moved out.</h1>
        <p className="mx-auto mt-3 max-w-md text-white/65">The page you are looking for does not exist. Let us help you find a home instead.</p>
        <div className="mt-8 flex justify-center gap-3"><Link to="/" className="btn-gold">Back home</Link><Link to="/properties" className="btn-outline">Browse properties</Link></div>
      </div>
    </section>
  )
}
