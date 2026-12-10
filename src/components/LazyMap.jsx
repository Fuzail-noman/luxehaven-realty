import { lazy, Suspense } from 'react'

const MapView = lazy(() => import('./MapView'))

// Leaflet is heavy, so it only loads when a page actually shows a map.
export default function LazyMap({ height = 'h-[420px]', className = '', ...props }) {
  return (
    <Suspense fallback={<div className={`skeleton ${height} ${className} !rounded-3xl`} />}>
      <MapView height={height} className={className} {...props} />
    </Suspense>
  )
}
