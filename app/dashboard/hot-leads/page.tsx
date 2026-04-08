'use client';

import { useEffect, useState } from 'react';
import { Flame } from 'lucide-react';
import HotLeadCard from '@/components/hot-leads/HotLeadCard';
import LeadDetailModal from '@/components/leads/LeadDetailModal';
import { Lead } from '@/lib/types';

export default function HotLeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [viewLead, setViewLead] = useState<Lead | null>(null);

  useEffect(() => {
    async function fetch_() {
      try {
        const res = await fetch('/api/leads/hot');
        if (res.ok) {
          const d = await res.json();
          setLeads(d.data ?? []);
        }
      } finally {
        setLoading(false);
      }
    }
    fetch_();
  }, []);

  return (
    <div className="p-6">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <Flame size={28} className="text-nl-red" />
        <div>
          <h1 className="text-xl font-bold text-navy flex items-center gap-2">
            Lead Nóng — Score ≥ 70
            {!loading && (
              <span className="bg-nl-red text-white text-sm px-2.5 py-0.5 rounded-full font-bold">
                {leads.length}
              </span>
            )}
          </h1>
          <p className="text-sm text-gray-500">Cần liên hệ trong 2 giờ</p>
        </div>
      </div>

      {/* Loading */}
      {loading && (
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="bg-gray-200 rounded-xl h-28 animate-pulse" />
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && leads.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-16 text-center">
          <div className="text-5xl mb-3">🎉</div>
          <h2 className="text-lg font-bold text-navy mb-1">Không có lead nóng hiện tại!</h2>
          <p className="text-gray-500 text-sm">Tốt lắm — tất cả lead đang được xử lý tốt.</p>
        </div>
      )}

      {/* Cards */}
      {!loading && leads.length > 0 && (
        <div className="space-y-3">
          {leads.map((lead) => (
            <HotLeadCard
              key={lead.id}
              lead={lead}
              onView={setViewLead}
            />
          ))}
        </div>
      )}

      <LeadDetailModal
        lead={viewLead}
        isOpen={!!viewLead}
        onClose={() => setViewLead(null)}
      />
    </div>
  );
}
