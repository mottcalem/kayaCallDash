import type { CallRecord } from '../types'
import { OUTCOME_LABELS, PURPOSE_LABELS } from '../types'
import { formatDuration, formatTime } from '../utils/format'
import './CallTable.css'

interface Props {
  calls: CallRecord[]
  selectedId?: string
  onSelect: (call: CallRecord) => void
}

export function CallTable({ calls, selectedId, onSelect }: Props) {
  if (calls.length === 0) {
    return <p className="table-empty">Filtrelere uyan görüşme bulunamadı.</p>
  }

  return (
    <div className="table-wrap">
      <table className="call-table">
        <thead>
          <tr>
            <th>Saat</th>
            <th>Müşteri</th>
            <th>Amaç</th>
            <th>Sonuç</th>
            <th>Süre</th>
            <th>Özet</th>
          </tr>
        </thead>
        <tbody>
          {calls.map((call) => (
            <tr
              key={call.id}
              className={selectedId === call.id ? 'is-selected' : undefined}
              onClick={() => onSelect(call)}
            >
              <td>
                <time dateTime={call.date}>{formatTime(call.date)}</time>
              </td>
              <td>
                <div className="cell-stack">
                  <strong>{call.customerName}</strong>
                  <span>{call.phone}</span>
                </div>
              </td>
              <td>
                <span className={`tag tag-purpose-${call.purpose}`}>
                  {PURPOSE_LABELS[call.purpose]}
                </span>
              </td>
              <td>
                <span className={`tag tag-${call.outcome}`}>
                  {OUTCOME_LABELS[call.outcome]}
                </span>
              </td>
              <td>{formatDuration(call.durationSec)}</td>
              <td className="summary-cell">{call.summary}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
