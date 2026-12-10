import Reveal from './Reveal'

export default function SectionTitle({ eyebrow, title, highlight, text, center = false, light = false, className = '' }) {
  return (
    <Reveal className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''} ${className}`}>
      {eyebrow && <span className={`eyebrow ${center ? 'justify-center' : ''}`}>{eyebrow}</span>}
      <h2 className={`text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-ink'}`}>
        {title} {highlight && <span className="gold-text italic">{highlight}</span>}
      </h2>
      {text && <p className={`mt-4 text-base leading-7 sm:text-lg ${light ? 'text-white/70' : 'text-ink/65'}`}>{text}</p>}
    </Reveal>
  )
}
