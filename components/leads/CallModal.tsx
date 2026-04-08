'use client';

import { Phone } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Lead } from '@/lib/types';
import { SCORE_CONFIG, SPIN_CONFIG } from '@/lib/constants';
import { formatPhone } from '@/lib/utils';

interface CallModalProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
}

const SPIN_HINTS = [
  { label: 'S — Tình huống', question: SPIN_CONFIG.s.questions[0], color: 'bg-blue-50 border-blue-200 text-blue-700' },
  { label: 'P — Vấn đề', question: SPIN_CONFIG.p.questions[0], color: 'bg-orange-50 border-orange-200 text-orange-700' },
  { label: 'I — Hệ quả', question: SPIN_CONFIG.i.questions[0], color: 'bg-red-50 border-red-200 text-red-700' },
  { label: 'N — Giá trị', question: SPIN_CONFIG.n.questions[0], color: 'bg-green-50 border-green-200 text-green-700' },
];

export default function CallModal({ lead, isOpen, onClose }: CallModalProps) {
  if (!lead) return null;
  const sc = SCORE_CONFIG[lead.scoreLabel];

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Gọi điện cho ${lead.name}`} size="md">
      {/* Info */}
      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl mb-4">
        <div>
          <p className="font-bold text-navy">{lead.name}</p>
          <p className="text-sm text-gray-500 font-mono">{formatPhone(lead.phone)}</p>
        </div>
        <div className="flex items-center gap-2">
          <span className={`font-mono font-bold ${sc.color}`}>{sc.emoji} {lead.score}</span>
          <Badge stage={lead.stage} />
        </div>
      </div>

      {/* SPIN Hints */}
      <p className="text-xs font-semibold text-gray-500 mb-2 uppercase tracking-wider">Gợi ý câu hỏi SPIN</p>
      <div className="space-y-2 mb-5">
        {SPIN_HINTS.map((hint) => (
          <div key={hint.label} className={`border rounded-lg p-2.5 ${hint.color}`}>
            <p className="text-xs font-bold mb-0.5">{hint.label}</p>
            <p className="text-xs">{hint.question}</p>
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex gap-3">
        <a href={`tel:${lead.phone}`} className="flex-1">
          <Button variant="primary" className="w-full">
            <Phone size={16} /> Xác nhận gọi
          </Button>
        </a>
        <Button variant="ghost" onClick={onClose}>
          Hủy
        </Button>
      </div>
    </Modal>
  );
}
