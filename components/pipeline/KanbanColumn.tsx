'use client';

import { Plus } from 'lucide-react';
import { Lead, LeadStage } from '@/lib/types';
import { STAGE_CONFIG } from '@/lib/constants';
import LeadCard from './LeadCard';

interface KanbanColumnProps {
  stage: LeadStage;
  leads: Lead[];
  onCardClick: (lead: Lead) => void;
  onAddLead?: () => void;
}

export default function KanbanColumn({ stage, leads, onCardClick, onAddLead }: KanbanColumnProps) {
  const config = STAGE_CONFIG[stage];

  return (
    <div className="flex flex-col w-64 flex-shrink-0 bg-gray-50 rounded-xl border border-gray-200">
      {/* Header */}
      <div className="flex items-center justify-between px-3 py-3 border-b border-gray-200">
        <div className="flex items-center gap-2">
          <span
            className={`inline-flex items-center justify-center w-5 h-5 rounded-full text-xs font-bold ${config.color} ${config.textColor}`}
          >
            {leads.length}
          </span>
          <span className="text-sm font-semibold text-navy">{config.label}</span>
        </div>
      </div>

      {/* Cards */}
      <div className="flex-1 overflow-y-auto p-2 space-y-2 min-h-[300px] max-h-[calc(100vh-250px)]">
        {leads.map((lead) => (
          <LeadCard key={lead.id} lead={lead} onClick={onCardClick} />
        ))}
        {leads.length === 0 && (
          <div className="flex items-center justify-center h-24 text-gray-400 text-xs">
            Không có lead
          </div>
        )}
      </div>

      {/* Footer: Add */}
      <div className="p-2 border-t border-gray-200">
        <button
          onClick={onAddLead}
          className="w-full flex items-center justify-center gap-1 py-1.5 text-xs text-gray-400 hover:text-navy hover:bg-gray-100 rounded-lg transition-colors"
        >
          <Plus size={14} />
          Thêm lead
        </button>
      </div>
    </div>
  );
}
