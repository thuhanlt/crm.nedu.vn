'use client';

import { useState } from 'react';
import { Phone, Mail, Briefcase, User, Tag, Target, Wallet, Calendar } from 'lucide-react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Lead, LeadStage } from '@/lib/types';
import {
  CHANNEL_CONFIG,
  NEED_CONFIG,
  BUDGET_CONFIG,
  SCORE_CONFIG,
  STAGE_CONFIG,
} from '@/lib/constants';
import { formatDate, formatPhone } from '@/lib/utils';
import { useToast } from '@/lib/context';

interface LeadDetailModalProps {
  lead: Lead | null;
  isOpen: boolean;
  onClose: () => void;
  onStageChange?: (leadId: string, stage: LeadStage) => void;
}

const STAGES: LeadStage[] = ['new', 'approaching', 'consulting', 'follow_up', 'closed_won', 'closed_lost'];

export default function LeadDetailModal({
  lead,
  isOpen,
  onClose,
  onStageChange,
}: LeadDetailModalProps) {
  const { addToast } = useToast();
  const [changingStage, setChangingStage] = useState(false);

  if (!lead) return null;
  const sc = SCORE_CONFIG[lead.scoreLabel];

  async function handleStageChange(stage: LeadStage) {
    if (!lead) return;
    try {
      setChangingStage(true);
      const res = await fetch(`/api/leads/${lead.id}/stage`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ to_stage: stage }),
      });
      if (res.ok) {
        addToast(`Đã chuyển ${lead.name} sang ${STAGE_CONFIG[stage].label}`, 'success');
        onStageChange?.(lead.id, stage);
        onClose();
      }
    } finally {
      setChangingStage(false);
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={`Chi tiết — ${lead.name}`} size="lg">
      {/* Score */}
      <div className="flex items-center gap-3 mb-5 p-3 bg-gray-50 rounded-xl">
        <div className={`text-4xl font-mono font-bold ${sc.color}`}>
          {sc.emoji} {lead.score}
        </div>
        <div>
          <p className={`font-semibold text-sm ${sc.color}`}>{sc.label}</p>
          <p className="text-xs text-gray-500">{sc.action}</p>
        </div>
        <div className="ml-auto">
          <Badge stage={lead.stage} />
        </div>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-3 mb-5">
        <InfoItem icon={<Phone size={14} />} label="Điện thoại" value={formatPhone(lead.phone)} />
        {lead.email && (
          <InfoItem icon={<Mail size={14} />} label="Email" value={lead.email} />
        )}
        {lead.job && (
          <InfoItem icon={<Briefcase size={14} />} label="Nghề nghiệp" value={lead.job} />
        )}
        <InfoItem
          icon={<Tag size={14} />}
          label="Kênh"
          value={CHANNEL_CONFIG[lead.channel].label}
        />
        <InfoItem
          icon={<Target size={14} />}
          label="Nhu cầu"
          value={NEED_CONFIG[lead.need].label}
        />
        <InfoItem
          icon={<Wallet size={14} />}
          label="Budget"
          value={BUDGET_CONFIG[lead.budget].label}
        />
        {lead.assigned_advisor && (
          <InfoItem
            icon={<User size={14} />}
            label="Tư vấn viên"
            value={lead.assigned_advisor.full_name}
          />
        )}
        <InfoItem
          icon={<Calendar size={14} />}
          label="Ngày vào"
          value={formatDate(lead.created_at)}
        />
      </div>

      {/* Initial Note */}
      {lead.initial_note && (
        <div className="bg-blue-50 rounded-lg p-3 mb-5">
          <p className="text-xs text-gray-500 mb-1 font-medium">Ghi chú ban đầu</p>
          <p className="text-sm text-gray-700">{lead.initial_note}</p>
        </div>
      )}

      {/* Actions */}
      <div className="flex gap-3 flex-wrap">
        <a href={`tel:${lead.phone}`}>
          <Button variant="primary" size="md">
            <Phone size={16} /> Gọi ngay
          </Button>
        </a>

        <div className="relative">
          <select
            defaultValue=""
            onChange={(e) => e.target.value && handleStageChange(e.target.value as LeadStage)}
            disabled={changingStage}
            className="appearance-none bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm font-semibold text-navy hover:bg-gray-50 cursor-pointer focus:outline-none focus:ring-2 focus:ring-navy"
          >
            <option value="" disabled>Đổi giai đoạn...</option>
            {STAGES.map((s) => (
              <option key={s} value={s} disabled={s === lead.stage}>
                {STAGE_CONFIG[s].label}
              </option>
            ))}
          </select>
        </div>
      </div>
    </Modal>
  );
}

function InfoItem({
  icon,
  label,
  value,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-start gap-2">
      <span className="text-gray-400 mt-0.5 flex-shrink-0">{icon}</span>
      <div>
        <p className="text-xs text-gray-400">{label}</p>
        <p className="text-sm font-medium text-gray-800">{value}</p>
      </div>
    </div>
  );
}
