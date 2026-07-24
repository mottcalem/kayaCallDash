import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { CallOutcome, CallRecord } from '../types'
import { OUTCOME_LABELS } from '../types'

interface Props {
  calls: CallRecord[]
}

const COLORS: Record<CallOutcome, string> = {
  interested: '#0d6e6e',
  transfer: '#b86b2a',
  no_response: '#4a5d66',
  wrong_number: '#9b3d4d',
}

export function OutcomeChart({ calls }: Props) {
  const data = (Object.keys(OUTCOME_LABELS) as CallOutcome[]).map((key) => ({
    key,
    name: OUTCOME_LABELS[key],
    count: calls.filter((c) => c.outcome === key).length,
  }))

  return (
    <article className="card">
      <h3>Sonuç dağılımı</h3>
      <p className="card-sub">Aramaların sonuç etiketlerine göre kırılımı</p>
      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer>
          <BarChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
            <CartesianGrid stroke="rgba(26,43,50,0.08)" vertical={false} />
            <XAxis
              dataKey="name"
              tick={{ fill: '#5a6e76', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              interval={0}
            />
            <YAxis
              allowDecimals={false}
              tick={{ fill: '#5a6e76', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              cursor={{ fill: 'rgba(13,110,110,0.06)' }}
              contentStyle={{
                borderRadius: 10,
                border: '1px solid rgba(26,43,50,0.1)',
                fontFamily: 'Outfit, sans-serif',
              }}
            />
            <Bar dataKey="count" radius={[8, 8, 0, 0]} maxBarSize={44}>
              {data.map((entry) => (
                <Cell key={entry.key} fill={COLORS[entry.key]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </article>
  )
}
