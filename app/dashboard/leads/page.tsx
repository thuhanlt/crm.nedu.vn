'use client';

import { useEffect, useState, useMemo } from 'react';
import { Plus } from 'lucide-react';
import LeadTable from '@/components/leads/LeadTable';
import LeadFilters from '@/components/leads/LeadFilters';
import AddLeadModal from '@/components/leads/AddLeadModal';
import LeadDetailModal from '@/components/leads/LeadDetailModal';
import CallModal from '@/components/leads/CallModal';
import Button from '@/components/ui/Button';
import { Lead } from '@/lib/types';

const PAGE_SIZE = 20;

export default function LeadsPage() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [stage, setStage] = useState('all');
  const [page, setPage] = useState(1);
  const [showAdd, setShowAdd] = useState(false);
  const [viewLead, setViewLead] = useState<Lead | null>(null);
  const [callLead, setCallLead] = useState<Lead | null>(null);

  useEffect(() => {
    fetchLeads();

    // Listen for topbar add-lead events
    function handleAddLead() { setShowAdd(true); }
    window.addEventListener('open-add-lead', handleAddLead);
    return () => window.removeEventListener('open-add-lead', handleAddLead);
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

  const filtered = useMemo(() => {
    let result = [...leads];
    if (stage !== 'all') result = result.filter((l) => l.stage === stage);
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (l) =>
          l.name.toLowerCase().includes(q) ||
          l.phone.includes(q) ||
          l.need.toLowerCase().includes(q) ||
          l.channel.toLowerCase().includes(q)
      );
    }
    return result;
  }, [leads, search, stage]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  function handleSearch(q: string) {
    setSearch(q);
    setPage(1);
  }
  function handleStageChange(s: string) {
    setStage(s);
    setPage(1);
  }

  return (
    <div className="p-6 space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-xl font-bold text-navy">Quản lý Lead</h1>
          <p className="text-sm text-gray-500">
            {filtered.length} lead{search || stage !== 'all' ? ' (đã lọc)' : ''}
          </p>
        </div>
        <Button variant="secondary" onClick={() => setShowAdd(true)}>
          <Plus size={16} /> Thêm Lead
        </Button>
      </div>

      {/* Filters */}
      <LeadFilters
        search={search}
        stage={stage}
        onSearchChange={handleSearch}
        onStageChange={handleStageChange}
      />

      {/* Table */}
      {loading ? (
        <div className="bg-white rounded-xl h-64 flex items-center justify-center text-gray-400 animate-pulse">
          Đang tải...
        </div>
      ) : (
        <LeadTable
          leads={paginated}
          onCall={setCallLead}
          onView={setViewLead}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      )}

      {/* Modals */}
      <AddLeadModal
        isOpen={showAdd}
        onClose={() => setShowAdd(false)}
        onSuccess={(lead) => setLeads((prev) => [lead, ...prev])}
      />
      <LeadDetailModal
        lead={viewLead}
        isOpen={!!viewLead}
        onClose={() => setViewLead(null)}
      />
      <CallModal
        lead={callLead}
        isOpen={!!callLead}
        onClose={() => setCallLead(null)}
      />
    </div>
  );
}
