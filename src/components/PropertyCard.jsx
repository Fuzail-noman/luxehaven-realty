import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import Img from './Img'
import { FaBed, FaBath, FaRulerCombined, FaHeart, FaRegHeart, FaMapMarkerAlt } from './Icons'
import { useShortlist } from '../context/ShortlistContext'
import { number, priceLabel, shortAddress, typeLabel } from '../lib/format'

export default function PropertyCard({ property: p, index = 0, view = 'grid' }) {
  const { isFavorite, toggleFavorite, isCompared, toggleCompare } = useShortlist()
  const fav = isFavorite(p._id)
  const cmp = isCompared(p._id)
  const list = view === 'list'

  const stop = (fn) => (e) => {
    e.preventDefault()
    e.stopPropagation()
    fn()
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.6, delay: Math.min(index % 6, 5) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8 }}
      className={`group card overflow-hidden transition-shadow duration-500 hover:shadow-[0_30px_60px_-20px_rgba(10,15,28,0.35)] ${list ? 'sm:flex' : ''}`}
    >
      <Link to={`/properties/${p.slug}`} className={`block ${list ? 'sm:flex sm:w-full' : ''}`}>
        <div className={`relative overflow-hidden ${list ? 'aspect-[4/3] sm:aspect-auto sm:w-80 sm:shrink-0' : 'aspect-[4/3]'}`}>
          <Img src={p.images?.[0]} alt={p.title} className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-110" />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/10" />

          <div className="absolute left-3 top-3 flex gap-2">
            <span className={`rounded-full px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider ${p.listingType === 'rent' ? 'bg-white text-ink' : 'bg-gold text-ink'}`}>
              For {p.listingType === 'rent' ? 'Rent' : 'Sale'}
            </span>
            {p.featured && <span className="rounded-full bg-ink/80 px-3 py-1 text-[0.65rem] font-bold uppercase tracking-wider text-gold backdrop-blur">Featured</span>}
          </div>

          <div className="absolute right-3 top-3 flex flex-col gap-2">
            <button
              onClick={stop(() => toggleFavorite(p._id))}
              aria-label={fav ? 'Remove from favorites' : 'Save to favorites'}
              className="grid h-9 w-9 place-items-center rounded-full bg-white/90 text-ink shadow-lg backdrop-blur transition hover:scale-110"
            >
              {fav ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
            </button>
            <button
              onClick={stop(() => toggleCompare(p._id))}
              aria-label="Compare"
              title="Compare"
              className={`grid h-9 w-9 place-items-center rounded-full text-xs font-bold shadow-lg backdrop-blur transition hover:scale-110 ${cmp ? 'bg-gold text-ink' : 'bg-white/90 text-ink'}`}
            >
              {cmp ? '✓' : '⇄'}
            </button>
          </div>

          <p className="absolute bottom-3 left-4 font-display text-2xl font-bold text-white drop-shadow">{priceLabel(p)}</p>
        </div>

        <div className="flex-1 p-5">
          <p className="mb-1 text-[0.7rem] font-semibold uppercase tracking-widest text-gold-600">{typeLabel(p.propertyType)}</p>
          <h3 className="line-clamp-1 text-xl font-bold text-ink transition-colors group-hover:text-gold-600">{p.title}</h3>
          <p className="mt-1 flex items-center gap-1.5 text-sm text-ink/60">
            <FaMapMarkerAlt className="shrink-0 text-gold" /> <span className="line-clamp-1">{p.address?.street}, {shortAddress(p)}</span>
          </p>
          {list && <p className="mt-3 line-clamp-2 hidden text-sm leading-6 text-ink/65 sm:block">{p.description}</p>}
          <div className="mt-4 flex items-center justify-between border-t border-ink/8 pt-4 text-sm text-ink/70">
            {p.propertyType !== 'land' && (
              <>
                <span className="flex items-center gap-1.5"><FaBed className="text-gold" /> {p.bedrooms} Beds</span>
                <span className="flex items-center gap-1.5"><FaBath className="text-gold" /> {p.bathrooms} Baths</span>
              </>
            )}
            <span className="flex items-center gap-1.5"><FaRulerCombined className="text-gold" /> {number(p.areaSqFt)} sqft</span>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
