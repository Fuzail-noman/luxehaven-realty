import {
  FaBed, FaBath, FaRulerCombined, FaCar, FaStar, FaStarHalfAlt, FaRegStar, FaHeart, FaRegHeart,
  FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaHome, FaKey, FaChartLine, FaTruckMoving, FaTools, FaHandshake,
} from 'react-icons/fa'

export { FaBed, FaBath, FaRulerCombined, FaCar, FaHeart, FaRegHeart, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope }

export function Stars({ rating = 5, className = 'text-gold' }) {
  return (
    <span className={`inline-flex items-center gap-0.5 ${className}`} aria-label={`${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((i) =>
        rating >= i ? <FaStar key={i} /> : rating >= i - 0.5 ? <FaStarHalfAlt key={i} /> : <FaRegStar key={i} />
      )}
    </span>
  )
}

export const SERVICE_ICONS = {
  buy: FaHome,
  sell: FaHandshake,
  rent: FaKey,
  invest: FaChartLine,
  relocate: FaTruckMoving,
  manage: FaTools,
}

export function Logo({ light = true, className = '' }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-gold to-gold-soft text-ink shadow-lg shadow-gold/30">
        <svg viewBox="0 0 64 64" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M10 32 32 12l22 20" />
          <path d="M16 30v22h32V30" />
          <path d="M27 52V38h10v14" />
        </svg>
      </span>
      <span className="leading-none">
        <span className={`block font-display text-xl font-bold tracking-tight ${light ? 'text-white' : 'text-ink'}`}>
          Luxe<span className="gold-text">Haven</span>
        </span>
        <span className={`block text-[0.6rem] font-semibold uppercase tracking-[0.4em] ${light ? 'text-white/60' : 'text-ink/50'}`}>
          Realty
        </span>
      </span>
    </span>
  )
}
