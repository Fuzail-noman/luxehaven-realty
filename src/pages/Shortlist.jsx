import { Link } from 'react-router-dom'
import { useApi, usePageTitle } from '../lib/hooks'
import { useAuth } from '../context/AuthContext'
import { useShortlist } from '../context/ShortlistContext'
import { money, number, typeLabel } from '../lib/format'
import PageHero from '../components/PageHero'
import PropertyCard from '../components/PropertyCard'
import Img from '../components/Img'
import { CardSkeleton, Empty } from '../components/Feedback'

export function Favorites() {
  usePageTitle('Saved Homes')
  const { user } = useAuth()
  const { favorites } = useShortlist()
  const { data, loading } = useApi('/properties/compare', { params: { ids: favorites.join(',') }, enabled: favorites.length > 0 })
  const list = (data?.data || []).filter((p) => favorites.includes(p._id))
  return (
    <>
      <PageHero compact title="Saved" highlight="homes" subtitle={user ? 'Synced to your account.' : 'Log in to keep your favorites across devices.'} crumbs={[{ label: 'Favorites' }]} image="1512917774080-9991f1c4c750" />
      <section className="container-x py-16">
        {!favorites.length ? <Empty title="No saved homes yet" text="Tap the heart on any listing to save it here." action={{ to: '/properties', label: 'Browse properties' }} /> : (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">{loading ? <CardSkeleton count={3} /> : list.map((p, i) => <PropertyCard key={p._id} property={p} index={i} />)}</div>
        )}
      </section>
    </>
  )
}

export function Compare() {
  usePageTitle('Compare')
  const { compare, toggleCompare, clearCompare } = useShortlist()
  const { data, loading } = useApi('/properties/compare', { params: { ids: compare.join(',') }, enabled: compare.length > 0 })
  const list = (data?.data || []).filter((p) => compare.includes(p._id))
  const rows = [
    ['Price', (p) => (p.listingType === 'rent' ? `${money(p.price)}/mo` : money(p.price))],
    ['Type', (p) => typeLabel(p.propertyType)],
    ['Location', (p) => `${p.address.city}, ${p.address.state}`],
    ['Bedrooms', (p) => p.bedrooms],
    ['Bathrooms', (p) => p.bathrooms],
    ['Area', (p) => `${number(p.areaSqFt)} sqft`],
    ['Price / sqft', (p) => (p.listingType === 'sale' ? money(p.pricePerSqFt) : '—')],
    ['Year built', (p) => p.yearBuilt || '—'],
    ['Garage', (p) => p.garage || '—'],
    ['Amenities', (p) => p.amenities?.length || 0],
  ]
  return (
    <>
      <PageHero compact title="Compare" highlight="properties" subtitle="Side-by-side view of up to three homes." crumbs={[{ label: 'Compare' }]} image="1600585154340-be6161a56a0c" />
      <section className="container-x py-16">
        {!compare.length ? <Empty title="Nothing to compare" text="Use the ⇄ button on property cards to add homes." action={{ to: '/properties', label: 'Browse properties' }} /> : loading ? <CardSkeleton count={2} /> : (
          <>
            <div className="mb-4 text-right"><button onClick={clearCompare} className="btn-outline-dark btn-sm">Clear all</button></div>
            <div className="overflow-x-auto"><table className="card w-full min-w-[640px] border-separate border-spacing-0 overflow-hidden text-sm">
              <thead><tr><th className="w-36 bg-sand p-4" />{list.map((p) => (
                <th key={p._id} className="bg-sand p-4 text-left align-top">
                  <Link to={`/properties/${p.slug}`}><Img src={p.images?.[0]} alt="" className="mb-3 aspect-[4/3] w-full rounded-xl object-cover" /><p className="font-display text-lg font-bold">{p.title}</p></Link>
                  <button onClick={() => toggleCompare(p._id)} className="mt-1 text-xs font-semibold text-red-500">Remove</button>
                </th>))}</tr></thead>
              <tbody>{rows.map(([label, fn], i) => (
                <tr key={label} className={i % 2 ? 'bg-sand/30' : ''}><td className="p-4 font-semibold text-ink/60">{label}</td>{list.map((p) => <td key={p._id} className="p-4 font-medium">{fn(p)}</td>)}</tr>))}</tbody>
            </table></div>
          </>
        )}
      </section>
    </>
  )
}
