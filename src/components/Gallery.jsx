import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Img from './Img'

export default function Gallery({ images = [], title = '' }) {
  const [active, setActive] = useState(0)
  const [open, setOpen] = useState(false)
  const list = images.length ? images : [null]

  const go = useCallback((d) => setActive((a) => (a + d + list.length) % list.length), [list.length])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false)
      if (e.key === 'ArrowRight') go(1)
      if (e.key === 'ArrowLeft') go(-1)
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, go])

  return (
    <>
      <div className="grid gap-3 lg:grid-cols-4 lg:grid-rows-2">
        <button onClick={() => setOpen(true)} className="group relative aspect-[16/10] overflow-hidden rounded-3xl lg:col-span-3 lg:row-span-2 lg:aspect-auto lg:min-h-[480px]">
          <AnimatePresence mode="popLayout">
            <motion.div key={active} initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} className="absolute inset-0">
              <Img src={list[active]} alt={`${title} photo ${active + 1}`} loading="eager" className="h-full w-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            </motion.div>
          </AnimatePresence>
          <span className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-4 py-2 text-xs font-semibold text-white backdrop-blur">
            {active + 1} / {list.length} · Click to enlarge
          </span>
          {list.length > 1 && (
            <>
              <span onClick={(e) => { e.stopPropagation(); go(-1) }} role="button" aria-label="Previous photo" className="absolute left-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-lg opacity-0 shadow-lg transition group-hover:opacity-100">‹</span>
              <span onClick={(e) => { e.stopPropagation(); go(1) }} role="button" aria-label="Next photo" className="absolute right-4 top-1/2 grid h-11 w-11 -translate-y-1/2 place-items-center rounded-full bg-white/90 text-lg opacity-0 shadow-lg transition group-hover:opacity-100">›</span>
            </>
          )}
        </button>
        <div className="grid grid-cols-4 gap-3 lg:col-span-1 lg:row-span-2 lg:grid-cols-1 lg:grid-rows-3">
          {list.slice(0, 4).map((src, i) => (
            <button key={i} onClick={() => setActive(i)} className={`relative aspect-[4/3] overflow-hidden rounded-2xl transition lg:aspect-auto ${active === i ? 'ring-4 ring-gold' : 'opacity-80 hover:opacity-100'}`}>
              <Img src={src} alt="" className="h-full w-full object-cover" />
              {i === 3 && list.length > 4 && (
                <span className="absolute inset-0 grid place-items-center bg-ink/60 text-lg font-bold text-white">+{list.length - 4}</span>
              )}
            </button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-[100] flex flex-col bg-ink/95 p-4 backdrop-blur-md" onClick={() => setOpen(false)}>
            <div className="flex items-center justify-between text-white">
              <p className="text-sm font-semibold">{title} — {active + 1}/{list.length}</p>
              <button onClick={() => setOpen(false)} className="grid h-10 w-10 place-items-center rounded-full bg-white/10 text-xl hover:bg-white/20" aria-label="Close">✕</button>
            </div>
            <div className="relative flex flex-1 items-center justify-center" onClick={(e) => e.stopPropagation()}>
              <button onClick={() => go(-1)} aria-label="Previous" className="absolute left-0 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-gold hover:text-ink">‹</button>
              <AnimatePresence mode="wait">
                <motion.div key={active} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.3 }} className="flex max-h-[78vh] max-w-6xl justify-center">
                  <Img src={list[active]} alt="" loading="eager" className="max-h-[78vh] rounded-2xl object-contain" />
                </motion.div>
              </AnimatePresence>
              <button onClick={() => go(1)} aria-label="Next" className="absolute right-0 z-10 grid h-12 w-12 place-items-center rounded-full bg-white/10 text-2xl text-white hover:bg-gold hover:text-ink">›</button>
            </div>
            <div className="mx-auto flex max-w-full gap-2 overflow-x-auto py-2" onClick={(e) => e.stopPropagation()}>
              {list.map((src, i) => (
                <button key={i} onClick={() => setActive(i)} className={`h-14 w-20 shrink-0 overflow-hidden rounded-lg transition ${active === i ? 'ring-2 ring-gold' : 'opacity-50 hover:opacity-100'}`}>
                  <Img src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
