import { useState } from 'react'
import { Link } from 'react-router-dom'
import toast from 'react-hot-toast'
import api, { errMsg } from '../lib/api'
import { useApi, usePageTitle } from '../lib/hooks'
import { formatDate, priceLabel } from '../lib/format'
import { Badge } from './Account'
import PageHero from '../components/PageHero'
import CountUp from '../components/CountUp'
import { Spinner } from '../components/Feedback'

const blank = { title: '', description: '', price: '', listingType: 'sale', propertyType: 'house', bedrooms: 3, bathrooms: 2, areaSqFt: '', street: '', city: '', state: '', zip: '', lat: '', lng: '', images: '', amenities: '' }

export default function Admin() {
  usePageTitle('Admin')
  const [tab, setTab] = useState('overview')
  const ov = useApi('/admin/overview')
  const inq = useApi('/admin/inquiries')
  const tours = useApi('/admin/tours')
  const props = useApi('/properties', { params: { status: 'all', limit: 100 } })
  const [f, setF] = useState(blank)
  const [busy, setBusy] = useState(false)
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const c = ov.data?.data?.counts

  const act = async (fn, msg, reload) => { try { await fn(); toast.success(msg); reload() } catch (e) { toast.error(errMsg(e)) } }

  const create = async (e) => {
    e.preventDefault(); setBusy(true)
    try {
      await api.post('/properties', {
        title: f.title, description: f.description, price: Number(f.price), listingType: f.listingType, propertyType: f.propertyType,
        bedrooms: Number(f.bedrooms), bathrooms: Number(f.bathrooms), areaSqFt: Number(f.areaSqFt), lat: Number(f.lat), lng: Number(f.lng),
        address: { street: f.street, city: f.city, state: f.state, zip: f.zip },
        images: f.images.split('\n').map((s) => s.trim()).filter(Boolean), amenities: f.amenities.split(',').map((s) => s.trim()).filter(Boolean),
      })
      toast.success('Property created'); setF(blank); props.reload(); ov.reload()
    } catch (er) { toast.error(errMsg(er)) } finally { setBusy(false) }
  }

  return (
    <>
      <PageHero compact title="Admin" highlight="panel" subtitle="Manage listings, inquiries and tour requests." crumbs={[{ label: 'Admin' }]} image="1486406146926-c627a92ad1ab" />
      <section className="container-x py-12">
        <div className="mb-8 flex flex-wrap gap-2">
          {[['overview', 'Overview'], ['properties', 'Properties'], ['add', 'Add property'], ['inquiries', 'Inquiries'], ['tours', 'Tours']].map(([k, l]) => <button key={k} onClick={() => setTab(k)} className={`chip ${tab === k ? 'chip-active' : ''}`}>{l}</button>)}
        </div>

        {tab === 'overview' && (
          <>
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
              {[['Users', c?.users], ['Properties', c?.properties], ['Active', c?.activeListings], ['New inquiries', c?.newInquiries], ['Pending tours', c?.pendingTours], ['Subscribers', c?.subscribers]].map(([l, v]) => (
                <div key={l} className="card p-5 text-center"><p className="font-display text-3xl font-bold text-gold-600"><CountUp to={v || 0} /></p><p className="text-xs font-semibold uppercase tracking-wider text-ink/55">{l}</p></div>))}
            </div>
            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="card p-6"><h3 className="mb-4 text-lg font-bold">Recent inquiries</h3>{ov.data?.data?.recentInquiries?.map((i) => <div key={i._id} className="flex justify-between border-b border-ink/5 py-2 text-sm last:border-0"><span>{i.name} · {i.property?.title || i.subject || i.type}</span><Badge s={i.status} /></div>)}</div>
              <div className="card p-6"><h3 className="mb-4 text-lg font-bold">Recent tours</h3>{ov.data?.data?.recentTours?.map((t) => <div key={t._id} className="flex justify-between border-b border-ink/5 py-2 text-sm last:border-0"><span>{t.name} · {t.property?.title}</span><Badge s={t.status} /></div>)}</div>
            </div>
          </>
        )}

        {tab === 'properties' && (
          <div className="card overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm">
            <thead className="bg-sand text-xs uppercase tracking-wider text-ink/60"><tr><th className="p-4">Title</th><th className="p-4">City</th><th className="p-4">Price</th><th className="p-4">Status</th><th className="p-4" /></tr></thead>
            <tbody>{props.data?.data?.map((p) => (
              <tr key={p._id} className="border-t border-ink/5">
                <td className="p-4 font-semibold"><Link to={`/properties/${p.slug}`} className="hover:text-gold-600">{p.title}</Link></td><td className="p-4">{p.address.city}, {p.address.state}</td><td className="p-4">{priceLabel(p)}</td>
                <td className="p-4"><select value={p.status} onChange={(e) => act(() => api.put(`/properties/${p._id}`, { status: e.target.value }), 'Status updated', props.reload)} className="input !w-auto !py-1.5">{['active', 'pending', 'sold', 'rented'].map((s) => <option key={s}>{s}</option>)}</select></td>
                <td className="p-4 text-right"><button onClick={() => window.confirm('Delete this property?') && act(() => api.delete(`/properties/${p._id}`), 'Deleted', props.reload)} className="text-xs font-bold text-red-500">Delete</button></td>
              </tr>))}</tbody></table></div>
        )}

        {tab === 'add' && (
          <form onSubmit={create} className="card grid max-w-3xl gap-4 p-7 sm:grid-cols-2">
            <input required className="input sm:col-span-2" placeholder="Title" value={f.title} onChange={set('title')} />
            <textarea required rows={3} className="input sm:col-span-2" placeholder="Description" value={f.description} onChange={set('description')} />
            <input required type="number" className="input" placeholder="Price (USD)" value={f.price} onChange={set('price')} />
            <input required type="number" className="input" placeholder="Area (sqft)" value={f.areaSqFt} onChange={set('areaSqFt')} />
            <select className="input" value={f.listingType} onChange={set('listingType')}><option value="sale">For sale</option><option value="rent">For rent</option></select>
            <select className="input" value={f.propertyType} onChange={set('propertyType')}>{['house', 'villa', 'apartment', 'condo', 'townhouse', 'penthouse', 'land'].map((t) => <option key={t}>{t}</option>)}</select>
            <input type="number" className="input" placeholder="Bedrooms" value={f.bedrooms} onChange={set('bedrooms')} />
            <input type="number" className="input" placeholder="Bathrooms" value={f.bathrooms} onChange={set('bathrooms')} />
            <input required className="input sm:col-span-2" placeholder="Street address" value={f.street} onChange={set('street')} />
            <input required className="input" placeholder="City" value={f.city} onChange={set('city')} />
            <div className="grid grid-cols-2 gap-4"><input required maxLength={2} className="input" placeholder="State (CA)" value={f.state} onChange={set('state')} /><input required className="input" placeholder="ZIP" value={f.zip} onChange={set('zip')} /></div>
            <input required type="number" step="any" className="input" placeholder="Latitude (e.g. 34.1052)" value={f.lat} onChange={set('lat')} />
            <input required type="number" step="any" className="input" placeholder="Longitude (e.g. -118.4147)" value={f.lng} onChange={set('lng')} />
            <textarea rows={3} className="input sm:col-span-2" placeholder="Image URLs (one per line)" value={f.images} onChange={set('images')} />
            <input className="input sm:col-span-2" placeholder="Amenities (comma separated)" value={f.amenities} onChange={set('amenities')} />
            <button disabled={busy} className="btn-gold sm:col-span-2">{busy ? <Spinner /> : 'Create property'}</button>
          </form>
        )}

        {tab === 'inquiries' && (
          <div className="space-y-4">{inq.data?.data?.map((i) => (
            <div key={i._id} className="card p-5"><div className="flex flex-wrap items-center justify-between gap-2"><p className="font-bold">{i.name} <span className="font-normal text-ink/55">· {i.email} {i.phone && `· ${i.phone}`}</span></p><div className="flex items-center gap-2"><Badge s={i.status} /><select value={i.status} onChange={(e) => act(() => api.patch(`/admin/inquiries/${i._id}`, { status: e.target.value }), 'Updated', inq.reload)} className="input !w-auto !py-1.5">{['new', 'contacted', 'closed'].map((s) => <option key={s}>{s}</option>)}</select></div></div>
              <p className="mt-1 text-xs text-ink/50">{i.property?.title || i.subject || i.type} · {formatDate(i.createdAt)}</p><p className="mt-2 whitespace-pre-line text-sm text-ink/70">{i.message}</p></div>))}</div>
        )}

        {tab === 'tours' && (
          <div className="space-y-4">{tours.data?.data?.map((t) => (
            <div key={t._id} className="card flex flex-wrap items-center justify-between gap-3 p-5"><div><p className="font-bold">{t.property?.title}</p><p className="text-sm text-ink/60">{t.name} · {t.email} · {t.phone}</p><p className="text-sm text-ink/60">{formatDate(t.date)} at {t.time} ({t.tourType})</p></div>
              <div className="flex items-center gap-2"><Badge s={t.status} /><select value={t.status} onChange={(e) => act(() => api.patch(`/admin/tours/${t._id}`, { status: e.target.value }), 'Updated', tours.reload)} className="input !w-auto !py-1.5">{['pending', 'confirmed', 'cancelled', 'completed'].map((s) => <option key={s}>{s}</option>)}</select></div></div>))}</div>
        )}
      </section>
    </>
  )
}
