'use client';

import { Phone, ChevronRight } from 'lucide-react';
import { Lead } from '@/lib/types';
import { CHANNEL_CONFIG, NEED_CONFIG } from '@/lib/constants';
import { formatPhone } from '@/lib/utils';

interface HotLeadCardProps {
  lead: Lead;
  onCall?: (lead: Lead) => void;
  onView?: (lead: Lead) => void;
}

export default function HotLeadCard({ lead, onCall, onView }: HotLeadCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 border-l-4 border-l-nl-red p-5 flex items-center gap-5">
      {/* Score */}
      <div className="flex flex-col items-center justify-center min-w-[72px]">
        <span className="text-5xl font-mono font-bold text-nl-red leading-none">
          {lead.score}
        </span>
        <span className="text-2xl mt-1">🔥</span>
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap mb-1">
          <p className="font-bold text-navy text-lg leading-tight">{lead.name}</p>
          <span className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
            {CHANNEL_CONFIG[lead.channel].label}
          </span>
        </div>
        {lead.job && (
          <p className="text-sm text-gray-500 mb-1">{lead.job}</p>
        )}
        <div className="flex flex-wrap gap-3 text-sm text-gray-600">
          <span className="font-mono">{formatPhone(lead.phone)}</span>
          <span>·</span>
          <span>{NEED_CONFIG[lead.need].label}</span>
          {lead.assigned_advisor && (
            <>
              <span>·</span>
              <span>TV: {lead.assigned_advisor.full_name}</span>
            </>
          )}
        </div>
        {lead.initial_note && (
          <p className="text-xs text-gray-400 mt-1.5 truncate">{lead.initial_note}</p>
        )}
      </div>

      {/* Actions */}
      <div className="flex flex-col gap-2 flex-shrink-0">
        <a href={`tel:${lead.phone}`} onClick={() => onCall?.(lead)}>
          <button className="flex items-center gap-2 bg-navy text-white px-4 py-2.5 rounded-xl font-semibold text-sm hover:bg-blue-900 transition-colors w-full justify-center">
            <Phone size={16} /> Gọi ngay
          </button>
        </a>
        <button
          onClick={() => onView?.(lead)}
          className="flex items-center gap-1 text-blue text-sm font-medium hover:underline justify-center"
        >
          Chi tiết <ChevronRight size={14} />
        </button>
      </div>
    </div>
  );
}
