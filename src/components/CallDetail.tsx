import { useEffect } from 'react'
import { X } from 'lucide-react'
import type { CallRecord } from '../types'
import { OUTCOME_LABELS, PURPOSE_LABELS } from '../types'
import { formatDuration, formatFullDate } from '../utils/format'
import { AudioPlayer } from './AudioPlayer'
import './CallDetail.css'

interface Props {
  call: CallRecord
  onClose: () => void
}

export function CallDetail({ call, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="drawer-backdrop" onClick={onClose} role="presentation">
      <aside
        className="drawer"
        role="dialog"
        aria-modal="true"
        aria-labelledby="call-detail-title"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="drawer-head">
          <div>
            <p className="drawer-kicker">Görüşme detayı</p>
            <h2 id="call-detail-title">{call.customerName}</h2>
          </div>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Kapat">
            <X size={18} />
          </button>
        </header>

        <div className="drawer-meta">
          <div>
            <span>Telefon</span>
            <strong>{call.phone}</strong>
          </div>
          <div>
            <span>Tarih</span>
            <strong>{formatFullDate(call.date)}</strong>
          </div>
          <div>
            <span>Süre</span>
            <strong>{formatDuration(call.durationSec)}</strong>
          </div>
          <div>
            <span>Dil</span>
            <strong>{call.language}</strong>
          </div>
        </div>

        <div className="drawer-tags">
          <span className={`tag tag-purpose-${call.purpose}`}>
            {PURPOSE_LABELS[call.purpose]}
          </span>
          <span className={`tag tag-${call.outcome}`}>
            {OUTCOME_LABELS[call.outcome]}
          </span>
        </div>

        <section className="drawer-block">
          <h3>Görüşme özeti</h3>
          <p>{call.summary}</p>
        </section>

        <section className="drawer-block">
          <h3>Ses kaydı</h3>
          <AudioPlayer src={call.recording} />
        </section>

        <section className="drawer-block">
          <h3>Teknik kimlik</h3>
          <code className="call-id">{call.callId}</code>
        </section>
      </aside>
    </div>
  )
}
