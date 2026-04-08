'use client';

import { useState } from 'react';
import { Phone, MessageSquare, Mail, Users, Check, X, Clock, Bot } from 'lucide-react';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import { FollowUpTask } from '@/lib/types';
import { SCORE_CONFIG } from '@/lib/constants';
import { useToast } from '@/lib/context';

interface FollowUpCardProps {
  task: FollowUpTask;
  onUpdate: (taskId: string, status: 'done' | 'skipped', reason?: string) => void;
}

const TASK_TYPE_CONFIG = {
  call: { label: 'Gọi điện', icon: <Phone size={14} /> },
  zalo_message: { label: 'Zalo', icon: <MessageSquare size={14} /> },
  email: { label: 'Email', icon: <Mail size={14} /> },
  meeting: { label: 'Gặp mặt', icon: <Users size={14} /> },
};

export default function FollowUpCard({ task, onUpdate }: FollowUpCardProps) {
  const { addToast } = useToast();
  const [showSkipModal, setShowSkipModal] = useState(false);
  const [skipReason, setSkipReason] = useState('');
  const [loading, setLoading] = useState(false);

  const lead = task.lead;
  if (!lead) return null;

  const sc = SCORE_CONFIG[lead.scoreLabel];
  const taskType = TASK_TYPE_CONFIG[task.task_type];

  async function handleDone() {
    setLoading(true);
    try {
      const res = await fetch(`/api/tasks/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'done' }),
      });
      if (res.ok) {
        addToast(`Đã đánh dấu hoàn thành — ${lead!.name}`, 'success');
        onUpdate(task.id, 'done');
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleSkip() {
    if (!skipReason.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/tasks/${task.id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'skipped', skip_reason: skipReason }),
      });
      if (res.ok) {
        addToast(`Đã bỏ qua — ${lead!.name}`, 'info');
        onUpdate(task.id, 'skipped', skipReason);
        setShowSkipModal(false);
        setSkipReason('');
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="font-bold text-navy">{lead.name}</span>
            <span className={`text-sm font-mono font-bold ${sc.color}`}>
              {sc.emoji} {lead.score}
            </span>
            {task.automation_triggered && (
              <span className="flex items-center gap-1 text-xs text-gray-500 bg-gray-100 px-2 py-0.5 rounded-full">
                <Bot size={11} /> Tự động D+{task.automation_day}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              {taskType.icon} {taskType.label}
            </span>
            {!task.automation_triggered && (
              <span className="flex items-center gap-1 text-xs bg-orange-50 text-gold px-2 py-0.5 rounded-full">
                <Clock size={11} /> Cần liên hệ ngay
              </span>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <a href={`tel:${lead.phone}`}>
            <Button variant="secondary" size="sm">
              <Phone size={14} /> Gọi
            </Button>
          </a>
          <Button variant="ghost" size="sm" onClick={handleDone} loading={loading}>
            <Check size={14} /> Xong
          </Button>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowSkipModal(true)}
            className="text-gray-400 border-gray-200"
          >
            <X size={14} /> Bỏ qua
          </Button>
        </div>
      </div>

      {/* Skip Modal */}
      <Modal
        isOpen={showSkipModal}
        onClose={() => setShowSkipModal(false)}
        title="Lý do bỏ qua"
        size="sm"
      >
        <div className="space-y-3">
          <p className="text-sm text-gray-600">
            Vui lòng nhập lý do bỏ qua follow-up cho <strong>{lead.name}</strong>:
          </p>
          <textarea
            value={skipReason}
            onChange={(e) => setSkipReason(e.target.value)}
            rows={3}
            placeholder="Học viên đang đi công tác..."
            className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue resize-none"
          />
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setShowSkipModal(false)}>
              Hủy
            </Button>
            <Button
              variant="danger"
              size="sm"
              onClick={handleSkip}
              disabled={!skipReason.trim()}
              loading={loading}
            >
              Xác nhận bỏ qua
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
