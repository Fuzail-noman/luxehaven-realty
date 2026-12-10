import { useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import toast from 'react-hot-toast'
import api, { errMsg } from '../lib/api'
import { useApi, usePageTitle } from '../lib/hooks'
import { useAuth } from '../context/AuthContext'
import { formatDate, money, typeLabel } from '../lib/format'
import PageHero from '../components/PageHero'
import Img from '../components/Img'
import { Logo } from '../components/Icons'
import { Empty, Spinner } from '../components/Feedback'

function AuthShell({ title, sub, children, alt }) {
  return (
    <section className="relative grid min-h-screen place-items-center overflow-hidden bg-ink px-4 pb-16 pt-28">
      <Img src="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&w=1900&q=70" alt="" loading="eager" className="absolute inset-0 h-full w-full animate-kenburns object-cover opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-ink/60 to-ink" />
      <motion.div initial={{ opacity: 0, y: 40, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.7 }} className="relative w-full max-w-md rounded-3xl bg-white p-8 shadow-2xl sm:p-10">
        <div className="mb-6 flex justify-center"><Logo light={false} /></div>
        <h1 className="text-center text-3xl font-bold">{title}</h1>
        <p className="mb-6 mt-1 text-center text-sm text-ink/60">{sub}</p>
        {children}
        <p className="mt-6 text-center text-sm text-ink/60">{alt}</p>
      </motion.div>
    </section>
  )
}

export function Login() {
  usePageTitle('Sign in')
  const { user, login } = useAuth()
  const nav = useNavigate()
  const loc = useLocation()
  const [f, setF] = useState({ email: '', password: '' })
  const [busy, setBusy] = useState(false)
  if (user) return <Navigate to={loc.state?.from || '/dashboard'} replace />
  const submit = async (e) => {
    e.preventDefault(); setBusy(true)
    try { const u = await login(f.email, f.password); toast.success(`Welcome back, ${u.name.split(' ')[0]}`); nav(loc.state?.from || '/dashboard') }
    catch (err) { toast.error(errMsg(err)) } finally { setBusy(false) }
  }
  return (
    <AuthShell title="Welcome back" sub="Sign in to manage saved homes and tours." alt={<>New here? <Link to="/register" className="font-semibold text-gold-600 underline">Create an account</Link></>}>
      <form onSubmit={submit} className="space-y-4">
        <div><label className="label">Email</label><input required type="email" className="input" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} /></div>
        <div><label className="label">Password</label><input required type="password" className="input" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} /></div>
        <button disabled={busy} className="btn-gold w-full">{busy ? <Spinner /> : 'Sign in'}</button>
      </form>
    </AuthShell>
  )
}

export function Register() {
  usePageTitle('Create account')
  const { user, register } = useAuth()
  const nav = useNavigate()
  const [f, setF] = useState({ name: '', email: '', phone: '', password: '' })
  const [busy, setBusy] = useState(false)
  if (user) return <Navigate to="/dashboard" replace />
  const submit = async (e) => {
    e.preventDefault(); setBusy(true)
    try { await register(f); toast.success('Account created. Welcome to LuxeHaven!'); nav('/dashboard') }
    catch (err) { toast.error(errMsg(err)) } finally { setBusy(false) }
  }
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  return (
    <AuthShell title="Create your account" sub="Save homes, book tours and track inquiries." alt={<>Already a member? <Link to="/login" className="font-semibold text-gold-600 underline">Sign in</Link></>}>
      <form onSubmit={submit} className="space-y-4">
        <div><label className="label">Full name</label><input required className="input" value={f.name} onChange={set('name')} /></div>
        <div><label className="label">Email</label><input required type="email" className="input" value={f.email} onChange={set('email')} /></div>
        <div><label className="label">Phone (optional)</label><input className="input" value={f.phone} onChange={set('phone')} /></div>
        <div><label className="label">Password</label><input required minLength={8} type="password" className="input" placeholder="At least 8 characters" value={f.password} onChange={set('password')} /></div>
        <button disabled={busy} className="btn-gold w-full">{busy ? <Spinner /> : 'Create account'}</button>
      </form>
    </AuthShell>
  )
}

const badge = { new: 'bg-blue-100 text-blue-700', pending: 'bg-amber-100 text-amber-700', confirmed: 'bg-emerald-100 text-emerald-700', contacted: 'bg-emerald-100 text-emerald-700', cancelled: 'bg-red-100 text-red-700', closed: 'bg-ink/10 text-ink/60', completed: 'bg-ink/10 text-ink/60' }
export const Badge = ({ s }) => <span className={`rounded-full px-3 py-1 text-xs font-bold capitalize ${badge[s] || 'bg-ink/10'}`}>{s}</span>

export function Dashboard() {
  usePageTitle('My Dashboard')
  const { user, updateProfile } = useAuth()
  const tours = useApi('/tours/mine')
  const inq = useApi('/inquiries/mine')
  const [tab, setTab] = useState('tours')
  const [p, setP] = useState({ name: user.name, phone: user.phone || '' })
  const cancel = async (id) => { try { await api.patch(`/tours/${id}/cancel`); toast.success('Tour cancelled'); tours.reload() } catch (e) { toast.error(errMsg(e)) } }
  const save = async (e) => { e.preventDefault(); try { await updateProfile(p); toast.success('Profile updated') } catch (er) { toast.error(errMsg(er)) } }
  return (
    <>
      <PageHero compact title={`Hello, ${user.name.split(' ')[0]}`} subtitle={user.email} crumbs={[{ label: 'Dashboard' }]} image="1600607687939-ce8a6c25118c" />
      <section className="container-x py-14">
        <div className="mb-8 flex flex-wrap gap-2">
          {[['tours', 'My tours'], ['inquiries', 'My inquiries'], ['profile', 'Profile']].map(([k, l]) => <button key={k} onClick={() => setTab(k)} className={`chip ${tab === k ? 'chip-active' : ''}`}>{l}</button>)}
          <Link to="/favorites" className="chip">Saved homes</Link>
        </div>
        {tab === 'tours' && (tours.data?.data?.length ? <div className="space-y-4">{tours.data.data.map((t) => (
          <div key={t._id} className="card flex flex-wrap items-center gap-4 p-4">
            <Img src={t.property?.images?.[0]} alt="" className="h-20 w-28 rounded-xl object-cover" />
            <div className="min-w-0 flex-1"><Link to={`/properties/${t.property?.slug}`} className="font-bold hover:text-gold-600">{t.property?.title}</Link><p className="text-sm text-ink/60">{formatDate(t.date)} · {t.time} · {typeLabel(t.tourType)}</p></div>
            <Badge s={t.status} />{t.status === 'pending' || t.status === 'confirmed' ? <button onClick={() => cancel(t._id)} className="btn-outline-dark btn-sm">Cancel</button> : null}
          </div>))}</div> : <Empty title="No tours booked" text="Open a listing and schedule a showing." action={{ to: '/properties', label: 'Browse homes' }} />)}
        {tab === 'inquiries' && (inq.data?.data?.length ? <div className="space-y-4">{inq.data.data.map((i) => (
          <div key={i._id} className="card p-5"><div className="mb-2 flex items-center justify-between"><p className="font-bold">{i.property?.title || i.subject || 'General inquiry'}</p><Badge s={i.status} /></div><p className="text-sm text-ink/65">{i.message}</p><p className="mt-2 text-xs text-ink/45">{formatDate(i.createdAt)}</p></div>))}</div> : <Empty title="No inquiries yet" />)}
        {tab === 'profile' && (
          <form onSubmit={save} className="card max-w-lg space-y-4 p-7">
            <div><label className="label">Name</label><input className="input" value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} /></div>
            <div><label className="label">Phone</label><input className="input" value={p.phone} onChange={(e) => setP({ ...p, phone: e.target.value })} /></div>
            <button className="btn-gold">Save changes</button>
          </form>
        )}
      </section>
    </>
  )
}

export { money }
