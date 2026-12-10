import { PROPERTY_TYPES, typeLabel } from '../lib/format'

const BEDS = ['', '1', '2', '3', '4', '5']

// Controlled filter panel. `values` is an object of strings; `onChange(patch)` merges changes.
export default function PropertyFilters({ values, onChange, onReset, meta }) {
  const field = 'space-y-1.5'
  const active = values.propertyType ? values.propertyType.split(',') : []

  const toggleType = (t) => {
    const next = active.includes(t) ? active.filter((x) => x !== t) : [...active, t]
    onChange({ propertyType: next.join(',') })
  }

  return (
    <div className="space-y-6">
      <div className={field}>
        <label className="label">Search</label>
        <input className="input" placeholder="City, address, ZIP…" value={values.q || ''} onChange={(e) => onChange({ q: e.target.value })} />
      </div>

      <div className="grid grid-cols-3 gap-1 rounded-full bg-sand p-1 text-xs font-semibold">
        {[['', 'All'], ['sale', 'Buy'], ['rent', 'Rent']].map(([v, l]) => (
          <button key={l} onClick={() => onChange({ listingType: v })} className={`rounded-full py-2 transition ${(values.listingType || '') === v ? 'bg-ink text-white shadow' : 'text-ink/60 hover:text-ink'}`}>
            {l}
          </button>
        ))}
      </div>

      <div className={field}>
        <label className="label">City</label>
        <select className="input" value={values.city || ''} onChange={(e) => onChange({ city: e.target.value })}>
          <option value="">Anywhere in the U.S.</option>
          {(meta?.cities || []).map((c) => <option key={c}>{c}</option>)}
        </select>
      </div>

      <div>
        <span className="label">Property type</span>
        <div className="flex flex-wrap gap-2">
          {PROPERTY_TYPES.map((t) => (
            <button key={t} onClick={() => toggleType(t)} className={`chip ${active.includes(t) ? 'chip-active' : ''}`}>{typeLabel(t)}</button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className={field}>
          <label className="label">Min price</label>
          <input type="number" min={0} className="input" placeholder="No min" value={values.minPrice || ''} onChange={(e) => onChange({ minPrice: e.target.value })} />
        </div>
        <div className={field}>
          <label className="label">Max price</label>
          <input type="number" min={0} className="input" placeholder="No max" value={values.maxPrice || ''} onChange={(e) => onChange({ maxPrice: e.target.value })} />
        </div>
      </div>

      <div>
        <span className="label">Bedrooms (min)</span>
        <div className="flex gap-2">
          {BEDS.map((b) => (
            <button key={b || 'any'} onClick={() => onChange({ beds: b })} className={`chip flex-1 justify-center !px-0 ${(values.beds || '') === b ? 'chip-active' : ''}`}>
              {b ? `${b}+` : 'Any'}
            </button>
          ))}
        </div>
      </div>

      <div>
        <span className="label">Bathrooms (min)</span>
        <div className="flex gap-2">
          {['', '1', '2', '3', '4'].map((b) => (
            <button key={b || 'any'} onClick={() => onChange({ baths: b })} className={`chip flex-1 justify-center !px-0 ${(values.baths || '') === b ? 'chip-active' : ''}`}>
              {b ? `${b}+` : 'Any'}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className={field}>
          <label className="label">Min sqft</label>
          <input type="number" min={0} className="input" value={values.minArea || ''} onChange={(e) => onChange({ minArea: e.target.value })} />
        </div>
        <div className={field}>
          <label className="label">Max sqft</label>
          <input type="number" min={0} className="input" value={values.maxArea || ''} onChange={(e) => onChange({ maxArea: e.target.value })} />
        </div>
      </div>

      <button onClick={onReset} className="btn-outline-dark w-full">Reset filters</button>
    </div>
  )
}
