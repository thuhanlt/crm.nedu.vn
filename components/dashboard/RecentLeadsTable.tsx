'use client';

import Link from 'next/link';
import { Phone } from 'lucide-react';
import { Lead } from '@/lib/types';
import Badge from '@/components/ui/Badge';
import Avatar from '@/components/ui/Avatar';
import { formatDate, formatPhone } from '@/lib/utils';
import { SCORE_CONFIG } from '@/lib/constants';

interface RecentLeadsTableProps {
  leads: Lead[];
  onCall?: (lead: Lead) => void;
  onView?: (lead: Lead) => void;
}

export default function RecentLeadsTable({ leads, onCall, onView }: RecentLeadsTableProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
        <h3 className="text-sm font-bold text-navy">Lead mới nhất</h3>
        <Link href="/dashboard/leads" className="text-blue text-sm font-medium hover:underline">
          Xem tất cả →
        </Link>
      </div>
      <div className="divide-y divide-gray-50">
        {leads.map((lead) => {
          const sc = SCORE_CONFIG[lead.scoreLabel];
          return (
            <div
              key={lead.id}
              className="flex items-center gap-3 px-5 py-3 hover:bg-gray-50 transition-colors"
            >
              <Avatar name={lead.name} size="sm" />
              <div className="flex-1 min-w-0">
                <button
                  onClick={() => onView?.(lead)}
                  className="font-semibold text-sm text-navy hover:text-blue truncate block text-left"
                >
                  {lead.name}
                </button>
                <p className="text-xs text-gray-400">{formatPhone(lead.phone)}</p>
              </div>
              <Badge stage={lead.stage} />
              <div className={`flex items-center gap-1 text-sm font-mono font-bold ${sc.color}`}>
                <span>{sc.emoji}</span>
                <span>{lead.score}</span>
              </div>
              <span className="text-xs text-gray-400 hidden sm:block">{formatDate(lead.created_at)}</span>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => onCall?.(lead)}
                  className="p-1.5 rounded-lg hover:bg-blue-50 text-blue transition-colors"
                  title="Gọi điện"
                >
                  <Phone size={15} />
                </button>
              </div>
            </div>
          );
        })}
        {leads.length === 0 && (
          <div className="px-5 py-8 text-center text-gray-400 text-sm">Chưa có lead nào</div>
        )}
      </div>
    </div>
  );
}
