import { Headphones, UserRoundCheck, UserRoundPlus, PhoneOff } from 'lucide-react'
import type { CallRecord } from '../types'
import './KpiRow.css'

interface Props {
  calls: CallRecord[]
}

export function KpiRow({ calls }: Props) {
  const total = calls.length
  const engaged = calls.filter((c) => c.outcome === 'interested' || c.outcome === 'transfer').length
  const transfers = calls.filter((c) => c.outcome === 'transfer').length
  const dead = calls.filter((c) => c.outcome === 'no_response' || c.outcome === 'wrong_number').length
  const engageRate = total ? Math.round((engaged / total) * 100) : 0

  const items = [
    {
      label: 'Toplam arama',
      value: String(total),
      hint: 'Bugünkü örnek set',
      icon: Headphones,
      tone: 'teal' as const,
    },
    {
      label: 'Etkileşim oranı',
      value: `%${engageRate}`,
      hint: `${engaged} yanıtlı görüşme`,
      icon: UserRoundCheck,
      tone: 'teal' as const,
    },
    {
      label: 'Temsilci talebi',
      value: String(transfers),
      hint: 'Sıcak lead / elde tutma',
      icon: UserRoundPlus,
      tone: 'amber' as const,
    },
    {
      label: 'Sonuçsuz',
      value: String(dead),
      hint: 'Yanıt yok + hatalı no',
      icon: PhoneOff,
      tone: 'rose' as const,
    },
  ]

  return (
    <section className="kpi-row" aria-label="Özet metrikler">
      {items.map((item) => {
        const Icon = item.icon
        return (
          <article key={item.label} className={`kpi kpi-${item.tone}`}>
            <div className="kpi-top">
              <span className="kpi-icon">
                <Icon size={16} strokeWidth={2.25} />
              </span>
              <span>{item.label}</span>
            </div>
            <strong>{item.value}</strong>
            <p>{item.hint}</p>
          </article>
        )
      })}
    </section>
  )
}
