'use client';

import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { ScoreDistribution } from '@/lib/types';

interface ScoreDonutProps {
  distribution: ScoreDistribution;
}

const COLORS = ['#C62828', '#E07B39', '#9ca3af'];
const LABELS = ['Lead Nóng 🔥', 'Lead Ấm 🌡️', 'Lead Lạnh ❄️'];

export default function ScoreDonut({ distribution }: ScoreDonutProps) {
  const data = [
    { label: 'Nóng', value: distribution.hot },
    { label: 'Ấm', value: distribution.warm },
    { label: 'Lạnh', value: distribution.cold },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
      <h3 className="text-sm font-bold text-navy mb-4">Phân loại Score</h3>
      <div className="flex items-center gap-4">
        <div className="relative">
          <ResponsiveContainer width={160} height={160}>
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={75}
                dataKey="value"
                stroke="none"
              >
                {data.map((_, i) => (
                  <Cell key={i} fill={COLORS[i]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '12px' }}
                formatter={(v, n) => [v, n]}
              />
            </PieChart>
          </ResponsiveContainer>
          {/* Center total */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <div className="font-bold text-xl text-navy font-mono">{distribution.total}</div>
              <div className="text-xs text-gray-400">tổng</div>
            </div>
          </div>
        </div>

        {/* Legend */}
        <div className="flex-1 space-y-3">
          {data.map((item, i) => (
            <div key={i} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full flex-shrink-0"
                  style={{ backgroundColor: COLORS[i] }}
                />
                <span className="text-xs text-gray-600">{LABELS[i]}</span>
              </div>
              <span className="font-bold text-sm text-navy font-mono">{item.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
