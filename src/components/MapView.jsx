import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet'
import L from 'leaflet'
import Img from './Img'
import { coordsOf, mapPriceLabel, priceLabel, shortAddress } from '../lib/format'

const TILES = {
  map: {
    url: 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
  },
  satellite: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Tiles &copy; Esri &mdash; Source: Esri, Maxar, Earthstar Geographics',
  },
}

const pinIcon = (label, active) =>
  L.divIcon({
    className: '',
    html: `<div class="map-pin ${active ? 'is-active' : ''}">${label}</div>`,
    iconSize: [0, 0],
  })

const homeIcon = L.divIcon({
  className: '',
  html: `<div class="map-home"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m3 11 9-8 9 8"/><path d="M5 10v10h14V10"/></svg></div>`,
  iconSize: [0, 0],
})

function FitBounds({ points }) {
  const map = useMap()
  useEffect(() => {
    if (!points.length) return
    if (points.length === 1) {
      map.setView([points[0].lat, points[0].lng], 15)
      return
    }
    map.fitBounds(points.map((p) => [p.lat, p.lng]), { padding: [50, 50], maxZoom: 12 })
  }, [points, map])
  return null
}

function FlyTo({ target }) {
  const map = useMap()
  useEffect(() => {
    if (target) map.flyTo([target.lat, target.lng], Math.max(map.getZoom(), 13), { duration: 1.1 })
  }, [target, map])
  return null
}

function PropertyPopup({ p }) {
  return (
    <Link to={`/properties/${p.slug}`} className="block">
      <div className="relative">
        <Img src={p.images?.[0]} alt={p.title} className="h-28 w-full object-cover" />
        <span className="absolute bottom-2 left-2 rounded-full bg-gold px-2.5 py-1 text-xs font-bold text-ink">{priceLabel(p)}</span>
      </div>
      <div className="p-3">
        <p className="line-clamp-1 font-display text-sm font-bold text-ink">{p.title}</p>
        <p className="text-xs text-ink/60">{shortAddress(p)}</p>
        <p className="mt-1.5 text-xs text-ink/70">
          {p.bedrooms} bd · {p.bathrooms} ba · {p.areaSqFt?.toLocaleString()} sqft
        </p>
      </div>
    </Link>
  )
}

/**
 * <MapView properties={[...]} />      -> price pins for many listings
 * <MapView properties={[p]} single /> -> one highlighted home with a surrounding area circle
 */
export default function MapView({ properties = [], single = false, activeId, flyTarget, height = 'h-[420px]', zoom = 4, className = '' }) {
  const [layer, setLayer] = useState('map')

  const items = useMemo(
    () => properties.map((p) => ({ p, c: coordsOf(p) })).filter((x) => x.c),
    [properties]
  )
  const points = useMemo(() => items.map((x) => x.c), [items])
  const first = points[0] || { lat: 39.5, lng: -98.35 }

  return (
    <div className={`relative isolate overflow-hidden rounded-3xl ${height} ${className}`}>
      <MapContainer center={[first.lat, first.lng]} zoom={single ? 15 : zoom} scrollWheelZoom={!single} className="h-full w-full" zoomControl>
        <TileLayer key={layer} url={TILES[layer].url} attribution={TILES[layer].attribution} maxZoom={19} />
        <FitBounds points={points} />
        {flyTarget && <FlyTo target={flyTarget} />}

        {single &&
          items[0] && (
            <>
              <Circle center={[items[0].c.lat, items[0].c.lng]} radius={350} pathOptions={{ color: '#c8a45d', fillColor: '#c8a45d', fillOpacity: 0.12, weight: 2 }} />
              <Marker position={[items[0].c.lat, items[0].c.lng]} icon={homeIcon}>
                <Popup>
                  <PropertyPopup p={items[0].p} />
                </Popup>
              </Marker>
            </>
          )}

        {!single &&
          items.map(({ p, c }) => (
            <Marker
              key={p._id}
              position={[c.lat, c.lng]}
              icon={pinIcon(mapPriceLabel(p), activeId === p._id)}
              zIndexOffset={activeId === p._id ? 1000 : 0}
            >
              <Popup>
                <PropertyPopup p={p} />
              </Popup>
            </Marker>
          ))}
      </MapContainer>

      <div className="absolute right-3 top-3 z-[500] flex overflow-hidden rounded-full bg-white p-1 text-xs font-semibold shadow-lg">
        {['map', 'satellite'].map((l) => (
          <button
            key={l}
            onClick={() => setLayer(l)}
            className={`rounded-full px-3 py-1.5 capitalize transition ${layer === l ? 'bg-ink text-white' : 'text-ink/60 hover:text-ink'}`}
          >
            {l}
          </button>
        ))}
      </div>
    </div>
  )
}
