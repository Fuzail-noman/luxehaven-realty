import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useApi, useDebounce, usePageTitle } from '../lib/hooks'
import { formatDate } from '../lib/format'
import PageHero from '../components/PageHero'
import { BlogCard } from '../components/Cards'
import Pagination from '../components/Pagination'
import Img from '../components/Img'
import Reveal from '../components/Reveal'
import { CardSkeleton, Empty, ErrorState, PageLoader } from '../components/Feedback'

export function Blog() {
  usePageTitle('Journal')
  const [page, setPage] = useState(1)
  const [category, setCategory] = useState('')
  const [q, setQ] = useState('')
  const dq = useDebounce(q)
  const { data, loading, error, reload } = useApi('/blog', { params: { page, limit: 6, ...(category ? { category } : {}), ...(dq ? { q: dq } : {}) } })
  return (
    <>
      <PageHero title="The" highlight="Journal" subtitle="Market insights, buying guides and lifestyle stories." crumbs={[{ label: 'Journal' }]} image="1499750310107-5fef28a66643">
        <input value={q} onChange={(e) => { setQ(e.target.value); setPage(1) }} placeholder="Search articles…" className="input max-w-md !rounded-full" />
      </PageHero>
      <section className="container-x py-16">
        <div className="mb-10 flex flex-wrap justify-center gap-2">
          {['', ...(data?.categories || [])].map((c) => <button key={c || 'all'} onClick={() => { setCategory(c); setPage(1) }} className={`chip ${category === c ? 'chip-active' : ''}`}>{c || 'All'}</button>)}
        </div>
        {error ? <ErrorState message={error} onRetry={reload} /> : (
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {loading ? <CardSkeleton count={6} /> : data?.data?.map((p, i) => <BlogCard key={p._id} post={p} index={i} />)}
          </div>
        )}
        {!loading && !error && !data?.data?.length && <Empty title="No articles found" />}
        <Pagination page={data?.page || 1} pages={data?.pages || 1} onChange={setPage} />
      </section>
    </>
  )
}

export function BlogPost() {
  const { slug } = useParams()
  const { data, loading, error, reload } = useApi(`/blog/${slug}`)
  const p = data?.data
  usePageTitle(p?.title)
  if (loading) return <PageLoader />
  if (error) return <div className="pb-24 pt-40"><ErrorState message={error} onRetry={reload} /></div>
  return (
    <>
      <section className="relative isolate overflow-hidden bg-ink pb-20 pt-40">
        <Img src={p.cover} alt="" loading="eager" className="absolute inset-0 -z-20 h-full w-full object-cover opacity-35" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-ink/70 to-ink" />
        <div className="container-x max-w-3xl text-center">
          <span className="rounded-full bg-gold px-4 py-1 text-xs font-bold uppercase tracking-wider text-ink">{p.category}</span>
          <h1 className="mt-5 text-4xl font-bold leading-tight text-white sm:text-5xl">{p.title}</h1>
          <p className="mt-5 text-sm text-white/65">By {p.author} · {formatDate(p.publishedAt)} · {p.readTime} min read</p>
        </div>
      </section>
      <article className="container-x max-w-3xl py-16">
        <Reveal><div className="prose-lux">{p.content.split('\n\n').map((para, i) => <p key={i}>{para}</p>)}</div></Reveal>
        <div className="mt-8 flex flex-wrap gap-2">{p.tags?.map((t) => <span key={t} className="chip">#{t}</span>)}</div>
        <Link to="/blog" className="btn-outline-dark mt-10">← Back to journal</Link>
      </article>
      {data.related?.length > 0 && (
        <section className="bg-sand/60 py-16"><div className="container-x">
          <h2 className="mb-8 text-3xl font-bold">Related <span className="gold-text italic">reading</span></h2>
          <div className="grid gap-7 md:grid-cols-3">{data.related.map((r, i) => <BlogCard key={r._id} post={r} index={i} />)}</div>
        </div></section>
      )}
    </>
  )
}
