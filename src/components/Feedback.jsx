import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'

export function CardSkeleton({ count = 6, className = '' }) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`card overflow-hidden ${className}`}>
          <div className="skeleton aspect-[4/3] !rounded-none" />
          <div className="space-y-3 p-5">
            <div className="skeleton h-5 w-2/3" />
            <div className="skeleton h-4 w-1/2" />
            <div className="skeleton h-4 w-full" />
          </div>
        </div>
      ))}
    </>
  )
}

export function Empty({ title = 'Nothing here yet', text, action }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="card mx-auto max-w-lg p-10 text-center">
      <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-gold/15 text-gold-600">
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
          <path d="m3 11 9-8 9 8" /><path d="M5 10v10h14V10" /><path d="M10 20v-6h4v6" />
        </svg>
      </div>
      <h3 className="text-xl font-bold">{title}</h3>
      {text && <p className="mt-2 text-sm leading-6 text-ink/60">{text}</p>}
      {action && (
        <Link to={action.to} className="btn-gold mt-6">
          {action.label}
        </Link>
      )}
    </motion.div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="card mx-auto max-w-lg p-10 text-center">
      <h3 className="text-xl font-bold">We couldn&apos;t load this</h3>
      <p className="mt-2 text-sm text-ink/60">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="btn-dark mt-6">
          Try again
        </button>
      )}
    </div>
  )
}

export function Spinner({ className = '' }) {
  return <span className={`inline-block h-5 w-5 animate-spin rounded-full border-2 border-current border-t-transparent ${className}`} />
}

export function PageLoader() {
  return (
    <div className="grid min-h-[60vh] place-items-center pt-24">
      <div className="relative">
        <span className="absolute inset-0 animate-pulse-ring rounded-full bg-gold/40" />
        <span className="relative grid h-14 w-14 place-items-center rounded-full bg-ink text-gold">
          <Spinner />
        </span>
      </div>
    </div>
  )
}
