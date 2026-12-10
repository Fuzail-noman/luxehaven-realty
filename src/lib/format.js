const usd0 = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })

export const money = (n) => usd0.format(Number(n) || 0)

export const compactMoney = (n) => {
  const v = Number(n) || 0
  if (v >= 1e9) return `$${(v / 1e9).toFixed(1).replace(/\.0$/, '')}B`
  if (v >= 1e6) return `$${(v / 1e6).toFixed(v >= 1e7 ? 1 : 2).replace(/\.?0+$/, '')}M`
  if (v >= 1e4) return `$${Math.round(v / 1e3)}K`
  return `$${v.toLocaleString('en-US')}`
}

export const priceLabel = (p) => (p?.listingType === 'rent' ? `${money(p.price)}/mo` : money(p?.price))

export const mapPriceLabel = (p) => (p?.listingType === 'rent' ? `${compactMoney(p.price)}/mo` : compactMoney(p?.price))

export const shortAddress = (p) => (p?.address ? `${p.address.city}, ${p.address.state}` : '')

export const fullAddress = (p) =>
  p?.address ? `${p.address.street}, ${p.address.city}, ${p.address.state} ${p.address.zip}` : ''

export const formatDate = (d, opts = { year: 'numeric', month: 'short', day: 'numeric' }) =>
  d ? new Date(d).toLocaleDateString('en-US', opts) : ''

export const number = (n) => Number(n || 0).toLocaleString('en-US')

export const coordsOf = (p) => {
  const c = p?.location?.coordinates
  return c && c.length === 2 ? { lat: c[1], lng: c[0] } : null
}

export const typeLabel = (t) => (t ? t.charAt(0).toUpperCase() + t.slice(1) : '')

export const PROPERTY_TYPES = ['house', 'villa', 'apartment', 'condo', 'townhouse', 'penthouse', 'land']
