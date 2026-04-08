'use client';

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';
import { PipelineStats } from '@/lib/types';

interface PipelineChartProps {
  stats: PipelineStats;
}

const STAGE_COLORS = ['#2E86AB', '#E07B39', '#6D28D9', '#1B3A6B', '#2E7D32'];
const STAGE_LABELS = ['Lead mới', 'Tiếp cận', 'Tư vấn', 'Follow-up', 'Chốt đơn'];

export default function PipelineChart({ stats }: PipelineChartProps) {
  const data = [
    { label: 'Lead mới', value: stats.new },
    { label: 'Tiếp cận', value: stats.approaching },
    { label: 'Tư vấn', value: stats.consulting },
    { label: 'Follow-up', value: stats.follow_up },
    { label: 'Chốt đơn', value: stats.closed_won },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100">
      <h3 className="text-sm font-bold text-navy mb-4">Pipeline — Các giai đoạn</h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={data} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
          <XAxis dataKey="label" tick={{ fontSize: 11, fill: '#6b7280' }} />
          <YAxis tick={{ fontSize: 11, fill: '#6b7280' }} />
          <Tooltip
            contentStyle={{ borderRadius: '8px', border: '1px solid #e5e7eb', fontSize: '12px' }}
          />
          <Bar dataKey="value" radius={[4, 4, 0, 0]} label={{ position: 'top', fontSize: 11 }}>
            {data.map((_, index) => (
              <Cell key={index} fill={STAGE_COLORS[index]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
