export default function Pagination({ page, pages, onChange }) {
  if (pages <= 1) return null
  const items = []
  for (let i = 1; i <= pages; i++) {
    if (i === 1 || i === pages || Math.abs(i - page) <= 1) items.push(i)
    else if (items[items.length - 1] !== '…') items.push('…')
  }
  return (
    <nav className="mt-12 flex flex-wrap items-center justify-center gap-2" aria-label="Pagination">
      <button disabled={page <= 1} onClick={() => onChange(page - 1)} className="btn-outline-dark btn-sm">
        Previous
      </button>
      {items.map((it, i) =>
        it === '…' ? (
          <span key={`d${i}`} className="px-2 text-ink/40">…</span>
        ) : (
          <button
            key={it}
            onClick={() => onChange(it)}
            className={`h-10 w-10 rounded-full text-sm font-semibold transition ${
              it === page ? 'bg-ink text-white shadow-lg' : 'bg-white text-ink/70 hover:bg-gold/20'
            }`}
          >
            {it}
          </button>
        )
      )}
      <button disabled={page >= pages} onClick={() => onChange(page + 1)} className="btn-outline-dark btn-sm">
        Next
      </button>
    </nav>
  )
}
