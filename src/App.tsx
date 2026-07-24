import { useMemo, useState } from 'react'
import { PhoneCall } from 'lucide-react'
import { calls } from './data/calls'
import type { CallOutcome, CallRecord } from './types'
import { KpiRow } from './components/KpiRow'
import { OutcomeChart } from './components/OutcomeChart'
import { PurposeChart } from './components/PurposeChart'
import { Filters } from './components/Filters'
import { CallTable } from './components/CallTable'
import { CallDetail } from './components/CallDetail'
import './App.css'

export default function App() {
  const [query, setQuery] = useState('')
  const [outcome, setOutcome] = useState<CallOutcome | 'all'>('all')
  const [selected, setSelected] = useState<CallRecord | null>(null)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    return calls.filter((call) => {
      if (outcome !== 'all' && call.outcome !== outcome) return false
      if (!q) return true
      return (
        call.phone.includes(q) ||
        call.customerName.toLowerCase().includes(q) ||
        call.summary.toLowerCase().includes(q) ||
        call.callId.toLowerCase().includes(q)
      )
    })
  }, [query, outcome])

  return (
    <div className="app">
      <header className="topbar">
        <div className="brand">
          <span className="brand-mark" aria-hidden>
            <PhoneCall size={18} strokeWidth={2.25} />
          </span>
          <div>
            <p className="brand-kicker">Kaya Club · AI Outbound</p>
            <h1>Arama Performans Paneli</h1>
          </div>
        </div>
        <p className="topbar-note">
          Yapay zeka destekli outbound aramalar — müşteri kazanımı ve elde tutma
        </p>
      </header>

      <main className="layout">
        <KpiRow calls={calls} />

        <section className="charts">
          <OutcomeChart calls={calls} />
          <PurposeChart calls={calls} />
        </section>

        <section className="panel">
          <div className="panel-head">
            <div>
              <h2>Görüşme kayıtları</h2>
              <p>Özetler, sonuç etiketleri ve ses kayıtları</p>
            </div>
            <Filters
              query={query}
              outcome={outcome}
              onQueryChange={setQuery}
              onOutcomeChange={setOutcome}
              resultCount={filtered.length}
            />
          </div>
          <CallTable calls={filtered} selectedId={selected?.id} onSelect={setSelected} />
        </section>
      </main>

      {selected && (
        <CallDetail call={selected} onClose={() => setSelected(null)} />
      )}
    </div>
  )
}
