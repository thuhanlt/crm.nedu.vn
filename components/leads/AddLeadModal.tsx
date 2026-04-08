'use client';

import { useState } from 'react';
import Modal from '@/components/ui/Modal';
import Button from '@/components/ui/Button';
import { AddLeadForm, Lead } from '@/lib/types';
import { CHANNEL_CONFIG, NEED_CONFIG, BUDGET_CONFIG } from '@/lib/constants';
import { MOCK_ADVISORS } from '@/mocks/data/leads';
import { useToast } from '@/lib/context';

interface AddLeadModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess?: (lead: Lead) => void;
}

const EMPTY_FORM: AddLeadForm = {
  name: '',
  phone: '',
  email: '',
  job: '',
  channel: undefined,
  need: undefined,
  budget: undefined,
  assigned_advisor_id: undefined,
  initial_note: '',
};

export default function AddLeadModal({ isOpen, onClose, onSuccess }: AddLeadModalProps) {
  const { addToast } = useToast();
  const [form, setForm] = useState<AddLeadForm>(EMPTY_FORM);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);

  function update(field: keyof AddLeadForm, value: string) {
    setForm((prev) => ({ ...prev, [field]: value || undefined }));
    setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  function validate(): boolean {
    const e: Record<string, string> = {};
    if (!form.name || form.name.trim().length < 2) {
      e.name = 'Họ tên ít nhất 2 ký tự';
    }
    if (!form.phone || !/^0\d{9}$/.test(form.phone)) {
      e.phone = 'Số điện thoại phải 10 số, bắt đầu bằng 0';
    }
    if (form.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      e.email = 'Email không hợp lệ';
    }
    if (form.initial_note && form.initial_note.length > 500) {
      e.initial_note = 'Ghi chú tối đa 500 ký tự';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        const d = await res.json();
        const lead: Lead = d.data;
        addToast(
          `✅ Đã lưu! Lead ${lead.name} — Score: ${lead.score} điểm (${lead.scoreLabel === 'hot' ? 'Nóng' : lead.scoreLabel === 'warm' ? 'Ấm' : 'Lạnh'})`,
          'success'
        );
        onSuccess?.(lead);
        setForm(EMPTY_FORM);
        onClose();
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Thêm Lead Mới" size="xl">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          {/* Name */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Họ và tên <span className="text-nl-red">*</span>
            </label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => update('name', e.target.value)}
              placeholder="Nguyễn Văn A"
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue"
            />
            {errors.name && <p className="text-xs text-nl-red mt-0.5">{errors.name}</p>}
          </div>

          {/* Phone */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-xs font-semibold text-gray-600 mb-1">
              Số điện thoại <span className="text-nl-red">*</span>
            </label>
            <input
              type="tel"
              value={form.phone}
              onChange={(e) => update('phone', e.target.value)}
              placeholder="0901234567"
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue"
            />
            {errors.phone && <p className="text-xs text-nl-red mt-0.5">{errors.phone}</p>}
          </div>

          {/* Email */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-xs font-semibold text-gray-600 mb-1">Email</label>
            <input
              type="email"
              value={form.email ?? ''}
              onChange={(e) => update('email', e.target.value)}
              placeholder="email@gmail.com"
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue"
            />
            {errors.email && <p className="text-xs text-nl-red mt-0.5">{errors.email}</p>}
          </div>

          {/* Job */}
          <div className="col-span-2 sm:col-span-1">
            <label className="block text-xs font-semibold text-gray-600 mb-1">Nghề nghiệp</label>
            <input
              type="text"
              value={form.job ?? ''}
              onChange={(e) => update('job', e.target.value)}
              placeholder="Nhân viên văn phòng"
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue"
            />
          </div>

          {/* Channel */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Kênh tiếp cận</label>
            <select
              value={form.channel ?? ''}
              onChange={(e) => update('channel', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue bg-white"
            >
              <option value="">Chọn kênh</option>
              {Object.entries(CHANNEL_CONFIG).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </div>

          {/* Need */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Nhu cầu học</label>
            <select
              value={form.need ?? ''}
              onChange={(e) => update('need', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue bg-white"
            >
              <option value="">Chọn nhu cầu</option>
              {Object.entries(NEED_CONFIG).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </div>

          {/* Budget */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Budget dự kiến</label>
            <select
              value={form.budget ?? ''}
              onChange={(e) => update('budget', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue bg-white"
            >
              <option value="">Chọn budget</option>
              {Object.entries(BUDGET_CONFIG).map(([k, v]) => (
                <option key={k} value={k}>{v.label}</option>
              ))}
            </select>
          </div>

          {/* Advisor */}
          <div>
            <label className="block text-xs font-semibold text-gray-600 mb-1">Tư vấn viên</label>
            <select
              value={form.assigned_advisor_id ?? ''}
              onChange={(e) => update('assigned_advisor_id', e.target.value)}
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue bg-white"
            >
              <option value="">Chọn tư vấn viên</option>
              {MOCK_ADVISORS.map((a) => (
                <option key={a.id} value={a.id}>{a.full_name}</option>
              ))}
            </select>
          </div>

          {/* Note */}
          <div className="col-span-2">
            <label className="block text-xs font-semibold text-gray-600 mb-1">Ghi chú ban đầu</label>
            <textarea
              value={form.initial_note ?? ''}
              onChange={(e) => update('initial_note', e.target.value)}
              rows={3}
              maxLength={500}
              placeholder="Ghi chú về học viên..."
              className="w-full px-3 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue resize-none"
            />
            <p className="text-xs text-gray-400 text-right">{(form.initial_note ?? '').length}/500</p>
            {errors.initial_note && (
              <p className="text-xs text-nl-red mt-0.5">{errors.initial_note}</p>
            )}
          </div>
        </div>

        <div className="flex justify-end gap-3 pt-2 border-t border-gray-100">
          <Button type="button" variant="ghost" onClick={onClose}>
            Hủy
          </Button>
          <Button type="submit" variant="primary" loading={loading}>
            Lưu Lead
          </Button>
        </div>
      </form>
    </Modal>
  );
}
