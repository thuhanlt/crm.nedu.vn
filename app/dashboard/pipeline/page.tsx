'use client';

import { useEffect, useState } from 'react';
import KanbanBoard from '@/components/pipeline/KanbanBoard';
import LeadDetailModal from '@/components/pipeline/LeadDetailModal';
import { Lead, LeadStage } from '@/lib/types';

export default function PipelinePage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLead, setSelectedLead] = useState<Lead | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLeads();
  }, []);

  async function fetchLeads() {
    try {
      const res = await fetch('/api/leads');
      if (res.ok) {
        const d = await res.json();
        setLeads(d.data ?? []);
      }
    } finally {
      setLoading(false);
    }
  }

  function handleStageChange(leadId: string, stage: LeadStage) {
    setLeads((prev) =>
      prev.map((l) => (l.id === leadId ? { ...l, stage } : l))
    );
  }

  if (loading) {
    return (
      <div className="p-6">
        <div className="flex gap-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <div key={i} className="w-64 flex-shrink-0 bg-gray-200 rounded-xl h-64 animate-pulse" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-6">
      <KanbanBoard
        leads={leads}
        onCardClick={setSelectedLead}
      />

      <LeadDetailModal
        lead={selectedLead}
        isOpen={!!selectedLead}
        onClose={() => setSelectedLead(null)}
        onStageChange={handleStageChange}
      />
    </div>
  );
}
