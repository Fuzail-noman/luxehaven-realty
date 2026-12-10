import { useMemo, useState } from 'react'
import { money } from '../lib/format'

export function calcMortgage({ price, downPct, rate, years, taxYearly, insuranceYearly, hoaMonthly }) {
  const principal = Math.max(price * (1 - downPct / 100), 0)
  const r = rate / 100 / 12
  const n = years * 12
  const pi = principal === 0 ? 0 : r === 0 ? principal / n : (principal * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
  const tax = taxYearly / 12
  const ins = insuranceYearly / 12
  const total = pi + tax + ins + hoaMonthly
  const totalInterest = pi * n - principal

  // yearly schedule
  const schedule = []
  let bal = principal
  for (let y = 1; y <= years; y++) {
    let interest = 0
    let paid = 0
    for (let m = 0; m < 12 && bal > 0.005; m++) {
      const i = bal * r
      const p = Math.min(pi - i, bal)
      interest += i
      paid += p
      bal -= p
    }
    schedule.push({ year: y, interest, principal: paid, balance: Math.max(bal, 0) })
  }
  return { principal, pi, tax, ins, hoa: hoaMonthly, total, totalInterest, schedule }
}

function Slider({ label, value, onChange, min, max, step = 1, format }) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div>
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-semibold text-ink/70">{label}</span>
        <span className="font-bold text-ink">{format ? format(value) : value}</span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-2 w-full cursor-pointer appearance-none rounded-full accent-gold"
        style={{ background: `linear-gradient(to right, var(--color-gold) ${pct}%, #e6dfd0 ${pct}%)` }}
      />
    </div>
  )
}

function Donut({ parts }) {
  const total = parts.reduce((s, p) => s + p.value, 0) || 1
  const R = 70
  const C = 2 * Math.PI * R
  let offset = 0
  return (
    <svg viewBox="0 0 180 180" className="h-44 w-44 -rotate-90">
      <circle cx="90" cy="90" r={R} fill="none" stroke="#efe8da" strokeWidth="22" />
      {parts.map((p) => {
        const len = (p.value / total) * C
        const el = (
          <circle
            key={p.label}
            cx="90"
            cy="90"
            r={R}
            fill="none"
            stroke={p.color}
            strokeWidth="22"
            strokeDasharray={`${Math.max(len - 2, 0)} ${C - Math.max(len - 2, 0)}`}
            strokeDashoffset={-offset}
            style={{ transition: 'all .6s cubic-bezier(.22,1,.36,1)' }}
          />
        )
        offset += len
        return el
      })}
    </svg>
  )
}

export default function MortgageCalc({ defaultPrice = 1000000, defaultTax = 0, defaultHoa = 0, compact = false, showSchedule = false }) {
  const [price, setPrice] = useState(defaultPrice)
  const [downPct, setDownPct] = useState(20)
  const [rate, setRate] = useState(6.5)
  const [years, setYears] = useState(30)
  const [taxYearly, setTaxYearly] = useState(defaultTax || Math.round(defaultPrice * 0.011))
  const [insuranceYearly, setInsurance] = useState(Math.round(defaultPrice * 0.0035))
  const [hoa, setHoa] = useState(defaultHoa)

  const res = useMemo(
    () => calcMortgage({ price, downPct, rate, years, taxYearly, insuranceYearly, hoaMonthly: hoa }),
    [price, downPct, rate, years, taxYearly, insuranceYearly, hoa]
  )

  const parts = [
    { label: 'Principal & interest', value: res.pi, color: '#0a0f1c' },
    { label: 'Property tax', value: res.tax, color: '#c8a45d' },
    { label: 'Insurance', value: res.ins, color: '#ead9ae' },
    ...(res.hoa ? [{ label: 'HOA', value: res.hoa, color: '#7c8aa8' }] : []),
  ]

  return (
    <div>
      <div className={`grid gap-8 ${compact ? '' : 'lg:grid-cols-2'}`}>
        <div className="space-y-6">
          <div>
            <label className="label">Home price</label>
            <input type="number" min={0} className="input !text-lg !font-bold" value={price} onChange={(e) => setPrice(Math.max(Number(e.target.value), 0))} />
          </div>
          <Slider label="Down payment" value={downPct} onChange={setDownPct} min={0} max={60} format={(v) => `${v}% · ${money((price * v) / 100)}`} />
          <Slider label="Interest rate" value={rate} onChange={setRate} min={2} max={12} step={0.05} format={(v) => `${v.toFixed(2)}%`} />
          <div>
            <span className="label">Loan term</span>
            <div className="grid grid-cols-3 gap-2">
              {[15, 20, 30].map((y) => (
                <button key={y} type="button" onClick={() => setYears(y)} className={`rounded-xl py-2.5 text-sm font-semibold transition ${years === y ? 'bg-ink text-white' : 'bg-sand text-ink/70 hover:bg-gold/25'}`}>
                  {y} years
                </button>
              ))}
            </div>
          </div>
          <div className={`grid gap-3 ${compact ? 'grid-cols-1' : 'sm:grid-cols-3'}`}>
            <div><label className="label">Tax / year</label><input type="number" min={0} className="input" value={taxYearly} onChange={(e) => setTaxYearly(Number(e.target.value))} /></div>
            <div><label className="label">Insurance / year</label><input type="number" min={0} className="input" value={insuranceYearly} onChange={(e) => setInsurance(Number(e.target.value))} /></div>
            <div><label className="label">HOA / month</label><input type="number" min={0} className="input" value={hoa} onChange={(e) => setHoa(Number(e.target.value))} /></div>
          </div>
        </div>

        <div className="rounded-3xl bg-ink p-6 text-white sm:p-8">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Estimated monthly payment</p>
          <p className="mt-2 font-display text-5xl font-bold">{money(res.total)}</p>
          <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row">
            <div className="relative shrink-0">
              <Donut parts={parts} />
              <div className="absolute inset-0 grid place-items-center text-center">
                <div>
                  <p className="text-[0.65rem] uppercase tracking-widest text-white/50">Loan</p>
                  <p className="font-display text-lg font-bold">{money(res.principal)}</p>
                </div>
              </div>
            </div>
            <ul className="w-full space-y-3 text-sm">
              {parts.map((p) => (
                <li key={p.label} className="flex items-center justify-between gap-3">
                  <span className="flex items-center gap-2 text-white/75"><span className="h-3 w-3 rounded-full" style={{ background: p.color }} />{p.label}</span>
                  <span className="font-semibold">{money(p.value)}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-sm">
            <div><p className="text-white/50">Total interest</p><p className="font-bold">{money(res.totalInterest)}</p></div>
            <div><p className="text-white/50">Total of payments</p><p className="font-bold">{money(res.pi * years * 12)}</p></div>
          </div>
        </div>
      </div>

      {showSchedule && (
        <div className="mt-10 overflow-hidden rounded-2xl border border-ink/8 bg-white">
          <div className="border-b border-ink/8 px-6 py-4"><h3 className="text-lg font-bold">Yearly amortization</h3></div>
          <div className="max-h-96 overflow-auto">
            <table className="w-full text-left text-sm">
              <thead className="sticky top-0 bg-sand text-xs uppercase tracking-wider text-ink/60">
                <tr><th className="px-6 py-3">Year</th><th className="px-6 py-3">Principal</th><th className="px-6 py-3">Interest</th><th className="px-6 py-3">Balance</th></tr>
              </thead>
              <tbody>
                {res.schedule.map((r) => (
                  <tr key={r.year} className="border-t border-ink/5">
                    <td className="px-6 py-3 font-semibold">{r.year}</td>
                    <td className="px-6 py-3">{money(r.principal)}</td>
                    <td className="px-6 py-3">{money(r.interest)}</td>
                    <td className="px-6 py-3">{money(r.balance)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      <p className="mt-4 text-xs text-ink/45">Estimates only. Actual payments depend on your lender, credit profile and local taxes.</p>
    </div>
  )
}
