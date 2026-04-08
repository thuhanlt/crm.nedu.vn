'use client';

import { useEffect, useState } from 'react';
import { Save } from 'lucide-react';
import Button from '@/components/ui/Button';
import { Lead } from '@/lib/types';
import { SPIN_CONFIG } from '@/lib/constants';
import { useToast } from '@/lib/context';

export default function SPINNoteForm() {
  const { addToast } = useToast();
  const [leads, setLeads] = useState<Lead[]>([]);
  const [selectedLeadId, setSelectedLeadId] = useState('');
  const [notes, setNotes] = useState({ spin_s: '', spin_p: '', spin_i: '', spin_n: '' });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch('/api/leads?stage=consulting')
      .then((r) => r.json())
      .then((d) => {
        const allLeads = d.data ?? [];
        // Also fetch follow_up
        return fetch('/api/leads?stage=follow_up')
          .then((r2) => r2.json())
          .then((d2) => setLeads([...allLeads, ...(d2.data ?? [])]));
      })
      .catch(() => {});
  }, []);

  function updateNote(key: keyof typeof notes, value: string) {
    setNotes((prev) => ({ ...prev, [key]: value }));
  }

  async function handleSave() {
    if (!selectedLeadId) {
      addToast('Vui lòng chọn học viên', 'error');
      return;
    }
    setLoading(true);
    try {
      const spinEntries: Array<{ key: string; type: string; value: string }> = [
        { key: 'spin_s', type: 'spin_s', value: notes.spin_s },
        { key: 'spin_p', type: 'spin_p', value: notes.spin_p },
        { key: 'spin_i', type: 'spin_i', value: notes.spin_i },
        { key: 'spin_n', type: 'spin_n', value: notes.spin_n },
      ].filter((e) => e.value.trim());

      await Promise.all(
        spinEntries.map((e) =>
          fetch('/api/notes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              lead_id: selectedLeadId,
              note_type: e.type,
              content: e.value,
            }),
          })
        )
      );

      const lead = leads.find((l) => l.id === selectedLeadId);
      addToast(`✅ Đã lưu ghi chú tư vấn cho ${lead?.name ?? 'học viên'}`, 'success');
      setNotes({ spin_s: '', spin_p: '', spin_i: '', spin_n: '' });
    } finally {
      setLoading(false);
    }
  }

  const spins = [
    { key: 'spin_s' as const, config: SPIN_CONFIG.s },
    { key: 'spin_p' as const, config: SPIN_CONFIG.p },
    { key: 'spin_i' as const, config: SPIN_CONFIG.i },
    { key: 'spin_n' as const, config: SPIN_CONFIG.n },
  ];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 space-y-4">
      <h3 className="font-bold text-navy">Ghi chú tư vấn SPIN</h3>

      {/* Lead Selector */}
      <div>
        <label className="block text-xs font-semibold text-gray-600 mb-1">
          Chọn học viên đang tư vấn
        </label>
        <select
          value={selectedLeadId}
          onChange={(e) => setSelectedLeadId(e.target.value)}
          className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue bg-white"
        >
          <option value="">Chọn học viên đang tư vấn...</option>
          {leads.map((l) => (
            <option key={l.id} value={l.id}>
              {l.name} — {l.phone}
            </option>
          ))}
        </select>
      </div>

      {/* SPIN Textareas */}
      {spins.map(({ key, config }) => (
        <div key={key}>
          <label className={`block text-xs font-bold mb-1 ${config.textColor}`}>
            [{config.label}] {config.title} — {config.titleVi}
          </label>
          <textarea
            value={notes[key]}
            onChange={(e) => updateNote(key, e.target.value)}
            rows={3}
            placeholder={config.placeholder}
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue resize-none"
          />
        </div>
      ))}

      <Button variant="primary" onClick={handleSave} loading={loading} className="w-full">
        <Save size={16} /> Lưu ghi chú tư vấn
      </Button>
    </div>
  );
}
