import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Img from './Img'
import { Stars } from './Icons'
import { formatDate } from '../lib/format'

export function AgentCard({ agent: a, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: (index % 4) * 0.08 }}
      whileHover={{ y: -8 }}
      className="group card overflow-hidden"
    >
      <Link to={`/agents/${a._id}`}>
        <div className="relative aspect-[4/4.4] overflow-hidden bg-sand">
          <Img src={a.photo} alt={a.name} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent opacity-80" />
          <div className="absolute inset-x-0 bottom-0 translate-y-2 p-5 text-white transition-transform duration-500 group-hover:translate-y-0">
            <p className="text-xs font-semibold uppercase tracking-widest text-gold">{a.city}, {a.state}</p>
            <h3 className="mt-1 text-xl font-bold">{a.name}</h3>
            <p className="text-sm text-white/75">{a.title}</p>
          </div>
        </div>
        <div className="flex items-center justify-between p-4 text-sm">
          <span className="flex items-center gap-2"><Stars rating={a.rating} className="text-xs text-gold" /> <b>{a.rating?.toFixed(1)}</b></span>
          <span className="text-ink/55">{a.salesCount} sales</span>
        </div>
      </Link>
    </motion.div>
  )
}

export function BlogCard({ post: p, index = 0 }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
      whileHover={{ y: -8 }}
      className="group card overflow-hidden"
    >
      <Link to={`/blog/${p.slug}`} className="block">
        <div className="relative aspect-[16/10] overflow-hidden">
          <Img src={p.cover} alt={p.title} className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-110" />
          <span className="absolute left-4 top-4 rounded-full bg-gold px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-ink">{p.category}</span>
        </div>
        <div className="p-6">
          <p className="text-xs font-medium text-ink/50">{formatDate(p.publishedAt)} · {p.readTime} min read</p>
          <h3 className="mt-2 line-clamp-2 text-xl font-bold leading-snug transition-colors group-hover:text-gold-600">{p.title}</h3>
          <p className="mt-3 line-clamp-3 text-sm leading-6 text-ink/65">{p.excerpt}</p>
          <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-gold-600">
            Read article <span className="transition-transform group-hover:translate-x-1.5">→</span>
          </span>
        </div>
      </Link>
    </motion.article>
  )
}

export function TestimonialSlider({ items = [] }) {
  const [i, setI] = useState(0)
  useEffect(() => {
    if (items.length < 2) return
    const t = setInterval(() => setI((x) => (x + 1) % items.length), 6500)
    return () => clearInterval(t)
  }, [items.length])

  if (!items.length) return null
  const t = items[i]

  return (
    <div className="mx-auto max-w-4xl text-center">
      <div className="relative min-h-[300px] sm:min-h-[260px]">
        <AnimatePresence mode="wait">
          <motion.div key={i} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -24 }} transition={{ duration: 0.5 }}>
            <span className="font-display text-7xl leading-none text-gold">“</span>
            <p className="-mt-6 font-display text-xl leading-9 text-white sm:text-3xl sm:leading-[1.5]">{t.quote}</p>
            <div className="mt-8 flex flex-col items-center gap-3">
              <Img src={t.avatar} alt={t.name} className="h-14 w-14 rounded-full object-cover ring-2 ring-gold" />
              <div>
                <p className="font-semibold text-white">{t.name}</p>
                <p className="text-sm text-white/60">{t.role} · {t.location}</p>
              </div>
              <Stars rating={t.rating} />
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-6 flex justify-center gap-2">
        {items.map((_, idx) => (
          <button key={idx} onClick={() => setI(idx)} aria-label={`Testimonial ${idx + 1}`} className={`h-2 rounded-full transition-all ${idx === i ? 'w-8 bg-gold' : 'w-2 bg-white/30 hover:bg-white/60'}`} />
        ))}
      </div>
    </div>
  )
}
