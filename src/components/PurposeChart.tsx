import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import type { CallRecord } from '../types'
import { PURPOSE_LABELS } from '../types'

interface Props {
  calls: CallRecord[]
}

const COLORS = ['#0d6e6e', '#b86b2a']

export function PurposeChart({ calls }: Props) {
  const data = [
    {
      name: PURPOSE_LABELS.acquisition,
      value: calls.filter((c) => c.purpose === 'acquisition').length,
    },
    {
      name: PURPOSE_LABELS.retention,
      value: calls.filter((c) => c.purpose === 'retention').length,
    },
  ]

  return (
    <article className="card">
      <h3>Amaç kırılımı</h3>
      <p className="card-sub">Kazanım vs. elde tutma</p>
      <div style={{ width: '100%', height: 220, position: 'relative' }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              innerRadius={58}
              outerRadius={82}
              paddingAngle={3}
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index]} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                borderRadius: 10,
                border: '1px solid rgba(26,43,50,0.1)',
                fontFamily: 'Outfit, sans-serif',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
        <ul className="purpose-legend">
          {data.map((item, i) => (
            <li key={item.name}>
              <span style={{ background: COLORS[i] }} />
              {item.name}
              <strong>{item.value}</strong>
            </li>
          ))}
        </ul>
      </div>
    </article>
  )
}
