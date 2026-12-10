import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { FaHeart } from './Icons'
import { Logo } from './Icons'
import { MORE_LINKS, NAV_LINKS } from '../data/site'
import { useAuth } from '../context/AuthContext'
import { useShortlist } from '../context/ShortlistContext'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [more, setMore] = useState(false)
  const [menu, setMenu] = useState(false)
  const { pathname, search } = useLocation()
  const { user, logout, isAdmin } = useAuth()
  const { favorites, compare } = useShortlist()
  const navigate = useNavigate()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setOpen(false)
    setMore(false)
    setMenu(false)
  }, [pathname, search])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => (document.body.style.overflow = '')
  }, [open])

  const solid = scrolled || pathname !== '/' || open

  const linkActive = (l) => {
    if (!l.match) return pathname === l.to
    return pathname === '/properties' && search.includes(`listingType=${l.match}`)
  }

  return (
    <>
      <motion.header
        initial={{ y: -90 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid ? 'bg-ink/92 py-3 shadow-2xl shadow-ink/30 backdrop-blur-xl' : 'bg-transparent py-5'
        }`}
      >
        <div className="container-x flex items-center justify-between">
          <Link to="/" aria-label="LuxeHaven Realty home">
            <Logo />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {NAV_LINKS.map((l) => (
              <Link key={l.label} to={l.to} className="relative px-4 py-2 text-sm font-medium text-white/80 transition hover:text-white">
                {l.label}
                {linkActive(l) && <motion.span layoutId="nav-underline" className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded bg-gold" />}
              </Link>
            ))}
            <div className="relative" onMouseEnter={() => setMore(true)} onMouseLeave={() => setMore(false)}>
              <button className="flex items-center gap-1 px-4 py-2 text-sm font-medium text-white/80 transition hover:text-white" aria-expanded={more}>
                More
                <svg className={`h-3 w-3 transition ${more ? 'rotate-180' : ''}`} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2"><path d="m2 4 4 4 4-4" /></svg>
              </button>
              <AnimatePresence>
                {more && (
                  <motion.div
                    initial={{ opacity: 0, y: 12, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-full w-56 pt-3"
                  >
                    <div className="overflow-hidden rounded-2xl border border-white/10 bg-ink/95 p-2 shadow-2xl backdrop-blur-xl">
                      {MORE_LINKS.map((l) => (
                        <NavLink key={l.to} to={l.to} className={({ isActive }) => `block rounded-xl px-4 py-2.5 text-sm transition hover:bg-white/10 ${isActive ? 'text-gold' : 'text-white/80'}`}>
                          {l.label}
                        </NavLink>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <Link to="/favorites" aria-label="Favorites" className="relative grid h-10 w-10 place-items-center rounded-full text-white/85 transition hover:bg-white/10 hover:text-gold">
              <FaHeart />
              {favorites.length > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.65rem] font-bold text-ink">{favorites.length}</span>}
            </Link>
            <Link to="/compare" aria-label="Compare" className="relative hidden h-10 w-10 place-items-center rounded-full text-lg text-white/85 transition hover:bg-white/10 hover:text-gold sm:grid">
              ⇄
              {compare.length > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-gold px-1 text-[0.65rem] font-bold text-ink">{compare.length}</span>}
            </Link>

            {user ? (
              <div className="relative">
                <button onClick={() => setMenu((m) => !m)} className="flex items-center gap-2 rounded-full border border-white/20 py-1 pl-1 pr-3 text-sm text-white transition hover:border-gold">
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-gold font-bold text-ink">{user.name?.[0]?.toUpperCase()}</span>
                  <span className="hidden max-w-24 truncate sm:block">{user.name.split(' ')[0]}</span>
                </button>
                <AnimatePresence>
                  {menu && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }} className="absolute right-0 top-full mt-3 w-52 overflow-hidden rounded-2xl border border-white/10 bg-ink/95 p-2 shadow-2xl backdrop-blur-xl">
                      <Link to="/dashboard" className="block rounded-xl px-4 py-2.5 text-sm text-white/85 hover:bg-white/10">My Dashboard</Link>
                      <Link to="/favorites" className="block rounded-xl px-4 py-2.5 text-sm text-white/85 hover:bg-white/10">Saved Homes</Link>
                      {isAdmin && <Link to="/admin" className="block rounded-xl px-4 py-2.5 text-sm text-gold hover:bg-white/10">Admin Panel</Link>}
                      <button onClick={() => { logout(); navigate('/') }} className="block w-full rounded-xl px-4 py-2.5 text-left text-sm text-red-300 hover:bg-white/10">Log out</button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link to="/login" className="btn-gold btn-sm hidden sm:inline-flex">Sign in</Link>
            )}

            <button onClick={() => setOpen((o) => !o)} aria-label="Menu" className="grid h-10 w-10 place-items-center rounded-full text-white lg:hidden">
              <span className="relative block h-4 w-6">
                <span className={`absolute left-0 h-0.5 w-6 rounded bg-current transition-all ${open ? 'top-1.5 rotate-45' : 'top-0'}`} />
                <span className={`absolute left-0 top-1.5 h-0.5 w-6 rounded bg-current transition-all ${open ? 'opacity-0' : ''}`} />
                <span className={`absolute left-0 h-0.5 w-6 rounded bg-current transition-all ${open ? 'top-1.5 -rotate-45' : 'top-3'}`} />
              </span>
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 260 }}
            className="fixed inset-0 z-40 overflow-y-auto bg-ink px-6 pb-10 pt-28 lg:hidden"
          >
            <motion.ul initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.05, delayChildren: 0.15 } } }} className="space-y-1">
              {[...NAV_LINKS, ...MORE_LINKS, { to: '/compare', label: 'Compare' }].map((l) => (
                <motion.li key={l.label + l.to} variants={{ hidden: { opacity: 0, x: 30 }, show: { opacity: 1, x: 0 } }}>
                  <Link to={l.to} className="block border-b border-white/10 py-3.5 font-display text-2xl text-white transition hover:text-gold">
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </motion.ul>
            <div className="mt-8 flex gap-3">
              {user ? (
                <Link to="/dashboard" className="btn-gold flex-1">Dashboard</Link>
              ) : (
                <>
                  <Link to="/login" className="btn-gold flex-1">Sign in</Link>
                  <Link to="/register" className="btn-outline flex-1">Join</Link>
                </>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
