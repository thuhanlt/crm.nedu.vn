'use client';

import { Phone, Eye, ChevronLeft, ChevronRight } from 'lucide-react';
import { Lead } from '@/lib/types';
import Badge from '@/components/ui/Badge';
import ScoreBar from '@/components/ui/ScoreBar';
import Avatar from '@/components/ui/Avatar';
import { CHANNEL_CONFIG, NEED_CONFIG } from '@/lib/constants';
import { formatDate, formatPhone } from '@/lib/utils';

interface LeadTableProps {
  leads: Lead[];
  onCall: (lead: Lead) => void;
  onView: (lead: Lead) => void;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export default function LeadTable({
  leads,
  onCall,
  onView,
  page,
  totalPages,
  onPageChange,
}: LeadTableProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-100">
            <tr>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Học viên
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Điện thoại
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Kênh
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Nhu cầu
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Giai đoạn
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider min-w-[140px]">
                Score
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Tư vấn viên
              </th>
              <th className="text-left px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Ngày vào
              </th>
              <th className="text-right px-4 py-3 text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Thao tác
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {leads.map((lead) => (
              <tr key={lead.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Avatar name={lead.name} size="sm" />
                    <button
                      onClick={() => onView(lead)}
                      className="font-semibold text-navy hover:text-blue text-left"
                    >
                      {lead.name}
                    </button>
                  </div>
                </td>
                <td className="px-4 py-3 text-gray-600 font-mono text-xs">
                  {formatPhone(lead.phone)}
                </td>
                <td className="px-4 py-3">
                  <span className="text-xs text-gray-600 bg-gray-100 px-2 py-0.5 rounded-full">
                    {CHANNEL_CONFIG[lead.channel].label}
                  </span>
                </td>
                <td className="px-4 py-3 text-xs text-gray-600">
                  {NEED_CONFIG[lead.need].label}
                </td>
                <td className="px-4 py-3">
                  <Badge stage={lead.stage} />
                </td>
                <td className="px-4 py-3">
                  <ScoreBar score={lead.score} />
                </td>
                <td className="px-4 py-3 text-xs text-gray-600">
                  {lead.assigned_advisor?.full_name ?? '—'}
                </td>
                <td className="px-4 py-3 text-xs text-gray-500">
                  {formatDate(lead.created_at)}
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-1">
                    <button
                      onClick={() => onCall(lead)}
                      className="p-1.5 rounded-lg hover:bg-blue-50 text-blue transition-colors"
                      title="Gọi điện"
                    >
                      <Phone size={15} />
                    </button>
                    <button
                      onClick={() => onView(lead)}
                      className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-500 transition-colors"
                      title="Xem chi tiết"
                    >
                      <Eye size={15} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
            {leads.length === 0 && (
              <tr>
                <td colSpan={9} className="px-4 py-12 text-center text-gray-400">
                  Không tìm thấy lead nào
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
          <p className="text-xs text-gray-500">
            Trang {page} / {totalPages}
          </p>
          <div className="flex gap-1">
            <button
              onClick={() => onPageChange(page - 1)}
              disabled={page === 1}
              className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={() => onPageChange(page + 1)}
              disabled={page === totalPages}
              className="p-1.5 rounded-lg hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
