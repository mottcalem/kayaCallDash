import type { CallOutcome } from '../types'
import { OUTCOME_LABELS } from '../types'
import './Filters.css'

interface Props {
  query: string
  outcome: CallOutcome | 'all'
  onQueryChange: (value: string) => void
  onOutcomeChange: (value: CallOutcome | 'all') => void
  resultCount: number
}

export function Filters({
  query,
  outcome,
  onQueryChange,
  onOutcomeChange,
  resultCount,
}: Props) {
  return (
    <div className="filters">
      <label className="filter-field">
        <span className="sr-only">Ara</span>
        <input
          type="search"
          placeholder="Telefon, isim veya özet ara…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
        />
      </label>
      <label className="filter-field">
        <span className="sr-only">Sonuç</span>
        <select
          value={outcome}
          onChange={(e) => onOutcomeChange(e.target.value as CallOutcome | 'all')}
        >
          <option value="all">Tüm sonuçlar</option>
          {(Object.keys(OUTCOME_LABELS) as CallOutcome[]).map((key) => (
            <option key={key} value={key}>
              {OUTCOME_LABELS[key]}
            </option>
          ))}
        </select>
      </label>
      <span className="filter-count">{resultCount} kayıt</span>
    </div>
  )
}
