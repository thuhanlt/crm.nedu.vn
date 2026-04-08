'use client';

import { Search, Filter } from 'lucide-react';
import { LeadStage } from '@/lib/types';
import { STAGE_CONFIG } from '@/lib/constants';

interface LeadFiltersProps {
  search: string;
  stage: string;
  onSearchChange: (v: string) => void;
  onStageChange: (v: string) => void;
}

export default function LeadFilters({
  search,
  stage,
  onSearchChange,
  onStageChange,
}: LeadFiltersProps) {
  const stages: Array<{ value: string; label: string }> = [
    { value: 'all', label: 'Tất cả giai đoạn' },
    ...Object.entries(STAGE_CONFIG).map(([key, cfg]) => ({
      value: key,
      label: cfg.label,
    })),
  ];

  return (
    <div className="flex flex-wrap items-center gap-3">
      <div className="relative flex-1 min-w-[200px] max-w-sm">
        <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Tìm theo tên, SĐT, nhu cầu, kênh..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
        />
      </div>

      <div className="relative">
        <Filter size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <select
          value={stage}
          onChange={(e) => onStageChange(e.target.value)}
          className="pl-8 pr-8 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue bg-white appearance-none cursor-pointer"
        >
          {stages.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
