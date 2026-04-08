'use client';

import Link from 'next/link';
import { AlertCircle, Clock } from 'lucide-react';
import { Lead } from '@/lib/types';

interface AlertBannerProps {
  hotLeads: Lead[];
  tasksDueToday: number;
}

export default function AlertBanner({ hotLeads, tasksDueToday }: AlertBannerProps) {
  if (hotLeads.length === 0 && tasksDueToday === 0) return null;

  return (
    <div className="space-y-2 mb-6">
      {hotLeads.length > 0 && (
        <div className="bg-red-50 border border-nl-red/30 rounded-xl p-4 flex items-start gap-3">
          <AlertCircle size={20} className="text-nl-red flex-shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="font-semibold text-nl-red text-sm">
              🔴 {hotLeads.length} lead đang HOT — Score ≥ 70! Liên hệ ngay trong 2 giờ.
            </p>
            <div className="flex flex-wrap gap-2 mt-2">
              {hotLeads.slice(0, 3).map((l) => (
                <span
                  key={l.id}
                  className="inline-flex items-center gap-1 bg-red-100 text-nl-red text-xs px-2 py-0.5 rounded-full font-medium"
                >
                  {l.name} · {l.score} điểm
                </span>
              ))}
              {hotLeads.length > 3 && (
                <span className="text-xs text-nl-red font-medium">+{hotLeads.length - 3} khác</span>
              )}
            </div>
          </div>
          <Link
            href="/dashboard/hot-leads"
            className="flex-shrink-0 text-nl-red text-sm font-semibold hover:underline whitespace-nowrap"
          >
            Xem ngay →
          </Link>
        </div>
      )}

      {tasksDueToday > 0 && (
        <div className="bg-orange-50 border border-gold/40 rounded-xl p-4 flex items-center gap-3">
          <Clock size={20} className="text-gold flex-shrink-0" />
          <p className="flex-1 text-sm font-medium text-orange-800">
            ⏰ {tasksDueToday} lead cần follow-up hôm nay — D+1, D+3, D+7.
          </p>
          <Link
            href="/dashboard/follow-up"
            className="flex-shrink-0 text-gold text-sm font-semibold hover:underline whitespace-nowrap"
          >
            Xem lịch →
          </Link>
        </div>
      )}
    </div>
  );
}
