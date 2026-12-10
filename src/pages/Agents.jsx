import { useMemo, useState } from 'react'
import { useApi, usePageTitle } from '../lib/hooks'
import PageHero from '../components/PageHero'
import { AgentCard } from '../components/Cards'
import { CardSkeleton, ErrorState } from '../components/Feedback'

export default function Agents() {
  usePageTitle('Our Agents')
  const { data, loading, error, reload } = useApi('/agents')
  const [q, setQ] = useState('')

  const list = useMemo(() => {
    const s = q.trim().toLowerCase()
    const all = data?.data || []
    if (!s) return all
    return all.filter((a) => `${a.name} ${a.city} ${a.state} ${(a.specialties || []).join(' ')} ${(a.languages || []).join(' ')}`.toLowerCase().includes(s))
  }, [data, q])

  return (
    <>
      <PageHero title="Meet our" highlight="advisors" subtitle="Experienced, local and relentlessly dedicated to your goals." crumbs={[{ label: 'Agents' }]} image="1560250097-0b93528c311a">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search by name, city, specialty or language…" className="input max-w-lg !rounded-full" />
      </PageHero>
      <section className="container-x py-20">
        {error ? <ErrorState message={error} onRetry={reload} /> : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {loading ? <CardSkeleton count={8} /> : list.map((a, i) => <AgentCard key={a._id} agent={a} index={i} />)}
          </div>
        )}
        {!loading && !error && list.length === 0 && <p className="text-center text-ink/60">No agents match &ldquo;{q}&rdquo;.</p>}
      </section>
    </>
  )
}
