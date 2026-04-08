'use client';

import { Lead, LeadStage } from '@/lib/types';
import KanbanColumn from './KanbanColumn';

const KANBAN_STAGES: LeadStage[] = ['new', 'approaching', 'consulting', 'follow_up', 'closed_won'];

interface KanbanBoardProps {
  leads: Lead[];
  onCardClick: (lead: Lead) => void;
  onAddLead?: () => void;
}

export default function KanbanBoard({ leads, onCardClick, onAddLead }: KanbanBoardProps) {
  const grouped = KANBAN_STAGES.reduce((acc, stage) => {
    acc[stage] = leads.filter((l) => l.stage === stage);
    return acc;
  }, {} as Record<LeadStage, Lead[]>);

  return (
    <div className="flex gap-4 overflow-x-auto pb-4 min-h-[500px]">
      {KANBAN_STAGES.map((stage) => (
        <KanbanColumn
          key={stage}
          stage={stage}
          leads={grouped[stage] ?? []}
          onCardClick={onCardClick}
          onAddLead={onAddLead}
        />
      ))}
    </div>
  );
}
