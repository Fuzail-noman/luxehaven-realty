import { useEffect, useState } from 'react'

const FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="650" viewBox="0 0 900 650"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1a2747"/><stop offset="1" stop-color="#0a0f1c"/></linearGradient></defs><rect width="900" height="650" fill="url(#g)"/><g fill="none" stroke="#c8a45d" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" opacity=".75"><path d="M330 340l120-95 120 95"/><path d="M360 325v110h180V325"/><path d="M425 435v-65h50v65"/></g></svg>`
  )

// <img> with lazy loading and a branded fallback if the image fails.
export default function Img({ src, alt = '', className = '', ...rest }) {
  const [failed, setFailed] = useState(false)
  useEffect(() => setFailed(false), [src])
  return (
    <img
      src={failed || !src ? FALLBACK : src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  )
}
