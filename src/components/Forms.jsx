import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import toast from 'react-hot-toast'
import api, { errMsg } from '../lib/api'
import { useAuth } from '../context/AuthContext'
import { Spinner } from './Feedback'

const SLOTS = ['09:00 AM', '10:00 AM', '11:00 AM', '12:00 PM', '01:00 PM', '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM', '06:00 PM']

const today = () => new Date().toISOString().split('T')[0]

function Success({ title, text, onReset }) {
  return (
    <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center">
      <motion.div
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', delay: 0.1 }}
        className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-emerald-100 text-emerald-600"
      >
        <svg viewBox="0 0 24 24" className="h-8 w-8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><motion.path d="m5 12 5 5L20 7" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.3, duration: 0.5 }} /></svg>
      </motion.div>
      <h4 className="text-xl font-bold">{title}</h4>
      <p className="mt-2 text-sm text-ink/60">{text}</p>
      <button onClick={onReset} className="btn-outline-dark btn-sm mt-5">Send another</button>
    </motion.div>
  )
}

// ---------------- Inquiry / contact form ----------------
export function InquiryForm({ propertyId, type = 'general', subject, defaultMessage = '', buttonLabel = 'Send Message', showSubject = false, extra }) {
  const { user } = useAuth()
  const blank = { name: user?.name || '', email: user?.email || '', phone: user?.phone || '', subject: subject || '', message: defaultMessage }
  const [form, setForm] = useState(blank)
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      const message = extra ? `${extra()}\n\n${form.message}`.trim() : form.message
      await api.post('/inquiries', { ...form, message, type, ...(propertyId ? { property: propertyId } : {}) })
      setDone(true)
    } catch (err) {
      toast.error(errMsg(err))
    } finally {
      setBusy(false)
    }
  }

  if (done)
    return (
      <Success
        title="Message sent"
        text="Thank you! One of our advisors will be in touch shortly."
        onReset={() => {
          setDone(false)
          setForm(blank)
        }}
      />
    )

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label">Full name</label>
          <input required className="input" value={form.name} onChange={set('name')} placeholder="Jane Doe" />
        </div>
        <div>
          <label className="label">Phone</label>
          <input className="input" value={form.phone} onChange={set('phone')} placeholder="(555) 123-4567" />
        </div>
      </div>
      <div>
        <label className="label">Email</label>
        <input required type="email" className="input" value={form.email} onChange={set('email')} placeholder="you@example.com" />
      </div>
      {showSubject && (
        <div>
          <label className="label">Subject</label>
          <input className="input" value={form.subject} onChange={set('subject')} placeholder="How can we help?" />
        </div>
      )}
      <div>
        <label className="label">Message</label>
        <textarea required rows={4} className="input resize-none" value={form.message} onChange={set('message')} placeholder="Tell us a little about what you're looking for…" />
      </div>
      <button disabled={busy} className="btn-gold w-full">
        {busy ? <Spinner /> : buttonLabel}
      </button>
    </form>
  )
}

// ---------------- Tour scheduling form ----------------
export function TourForm({ propertyId }) {
  const { user } = useAuth()
  const blank = { name: user?.name || '', email: user?.email || '', phone: user?.phone || '', date: '', time: SLOTS[1], tourType: 'in-person', notes: '' }
  const [form, setForm] = useState(blank)
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      await api.post('/tours', { ...form, property: propertyId })
      setDone(true)
    } catch (err) {
      toast.error(errMsg(err))
    } finally {
      setBusy(false)
    }
  }

  return (
    <AnimatePresence mode="wait">
      {done ? (
        <Success key="ok" title="Tour requested" text="We'll confirm your showing by email shortly." onReset={() => { setDone(false); setForm(blank) }} />
      ) : (
        <motion.form key="form" onSubmit={submit} className="space-y-4" exit={{ opacity: 0 }}>
          <div className="grid grid-cols-2 gap-2 rounded-full bg-sand p-1 text-sm font-semibold">
            {['in-person', 'virtual'].map((t) => (
              <button type="button" key={t} onClick={() => setForm((f) => ({ ...f, tourType: t }))} className={`rounded-full py-2 capitalize transition ${form.tourType === t ? 'bg-ink text-white shadow' : 'text-ink/60'}`}>
                {t === 'in-person' ? 'In person' : 'Video tour'}
              </button>
            ))}
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label className="label">Date</label>
              <input required type="date" min={today()} className="input" value={form.date} onChange={set('date')} />
            </div>
            <div>
              <label className="label">Time</label>
              <select className="input" value={form.time} onChange={set('time')}>
                {SLOTS.map((s) => <option key={s}>{s}</option>)}
              </select>
            </div>
          </div>
          <input required className="input" placeholder="Full name" value={form.name} onChange={set('name')} />
          <div className="grid gap-3 sm:grid-cols-2">
            <input required type="email" className="input" placeholder="Email" value={form.email} onChange={set('email')} />
            <input required className="input" placeholder="Phone" value={form.phone} onChange={set('phone')} />
          </div>
          <textarea rows={2} className="input resize-none" placeholder="Anything we should know? (optional)" value={form.notes} onChange={set('notes')} />
          <button disabled={busy} className="btn-gold w-full">{busy ? <Spinner /> : 'Request a Tour'}</button>
        </motion.form>
      )}
    </AnimatePresence>
  )
}
