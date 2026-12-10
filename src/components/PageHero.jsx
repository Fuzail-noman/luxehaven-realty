import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import Img from './Img'

const unsplash = (id) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1900&q=75`

export default function PageHero({
  title,
  highlight,
  subtitle,
  crumbs = [],
  image = '1600585154340-be6161a56a0c',
  compact = false,
  children,
}) {
  return (
    <section className={`relative isolate overflow-hidden bg-ink ${compact ? 'pb-14 pt-32' : 'pb-20 pt-36 sm:pb-24 sm:pt-44'}`}>
      <Img src={unsplash(image)} alt="" loading="eager" className="absolute inset-0 -z-20 h-full w-full animate-kenburns object-cover opacity-45" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/80 via-ink/60 to-ink" />
      <div className="absolute -right-24 top-20 -z-10 h-72 w-72 animate-float rounded-full bg-gold/15 blur-3xl" />
      <div className="container-x relative">
        {crumbs.length > 0 && (
          <motion.nav
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium uppercase tracking-widest text-white/60"
          >
            <Link to="/" className="transition hover:text-gold">Home</Link>
            {crumbs.map((c) => (
              <span key={c.label} className="flex items-center gap-2">
                <span className="text-gold">/</span>
                {c.to ? <Link to={c.to} className="transition hover:text-gold">{c.label}</Link> : <span className="text-white">{c.label}</span>}
              </span>
            ))}
          </motion.nav>
        )}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-4xl text-4xl font-bold leading-[1.1] text-white sm:text-5xl lg:text-6xl"
        >
          {title} {highlight && <span className="gold-text italic">{highlight}</span>}
        </motion.h1>
        {subtitle && (
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="mt-5 max-w-2xl text-base leading-7 text-white/75 sm:text-lg"
          >
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.3 }} className="mt-8">
            {children}
          </motion.div>
        )}
      </div>
    </section>
  )
}
