'use client';

import { useEffect, useState } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import Sidebar from '@/components/layout/Sidebar';
import Topbar from '@/components/layout/Topbar';

const PAGE_TITLES: Record<string, string> = {
  '/dashboard': 'Dashboard',
  '/dashboard/pipeline': 'Pipeline Kanban',
  '/dashboard/leads': 'Quản lý Lead',
  '/dashboard/hot-leads': 'Lead Nóng',
  '/dashboard/follow-up': 'Follow-up',
  '/dashboard/spin': 'SPIN Script',
  '/dashboard/objections': 'Xử lý Từ Chối',
  '/dashboard/scoring': 'Lead Scoring',
};

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const [checked, setChecked] = useState(false);
  const [addLeadOpen, setAddLeadOpen] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem('nedu_user');
    if (!stored) {
      router.push('/login');
    } else {
      setChecked(true);
    }
  }, [router]);

  if (!checked) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-2">🎓</div>
          <p className="text-navy font-semibold">Đang tải...</p>
        </div>
      </div>
    );
  }

  const title = PAGE_TITLES[pathname] ?? 'CRM Học Viên';

  return (
    <div className="min-h-screen bg-gray-50">
      <Sidebar />
      <div className="ml-60">
        <Topbar
          title={title}
          onAddLead={pathname === '/dashboard/leads' ? () => setAddLeadOpen(true) : undefined}
        />
        <main className="pt-16 min-h-screen">
          {/* Pass addLeadOpen state via a global event for the leads page */}
          {children}
        </main>
      </div>
    </div>
  );
}
