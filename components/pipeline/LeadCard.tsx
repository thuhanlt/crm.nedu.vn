'use client';

import { Lead } from '@/lib/types';
import { SCORE_CONFIG, NEED_CONFIG } from '@/lib/constants';
import { formatRelativeTime } from '@/lib/utils';

interface LeadCardProps {
  lead: Lead;
  onClick: (lead: Lead) => void;
}

export default function LeadCard({ lead, onClick }: LeadCardProps) {
  const sc = SCORE_CONFIG[lead.scoreLabel];
  const need = NEED_CONFIG[lead.need];

  return (
    <div
      onClick={() => onClick(lead)}
      className="bg-white rounded-lg p-3 shadow-sm border border-gray-100 cursor-pointer hover:border-navy hover:shadow-md transition-all group"
    >
      <div className="flex items-start justify-between gap-2 mb-1.5">
        <p className="font-semibold text-sm text-navy group-hover:text-blue truncate flex-1">
          {lead.name}
        </p>
        <div className={`flex items-center gap-0.5 text-xs font-mono font-bold flex-shrink-0 ${sc.color}`}>
          <span>{sc.emoji}</span>
          <span>{lead.score}</span>
        </div>
      </div>
      <p className="text-xs text-gray-500 truncate mb-2">{need.label}</p>
      <div className="flex items-center justify-between">
        <span className="text-xs text-gray-400">{formatRelativeTime(lead.created_at)}</span>
        {lead.assigned_advisor && (
          <span className="text-xs text-gray-400 truncate max-w-[80px]">
            {lead.assigned_advisor.full_name}
          </span>
        )}
      </div>
    </div>
  );
}
