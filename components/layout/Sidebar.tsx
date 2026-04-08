'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  GitBranch,
  Users,
  Flame,
  Calendar,
  MessageSquare,
  Shield,
  Star,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface NavItem {
  href: string;
  icon: React.ReactNode;
  label: string;
  badge?: number;
  badgeColor?: string;
}

interface SidebarBadges {
  totalLeads: number;
  hotLeads: number;
  tasksDueToday: number;
}

export default function Sidebar() {
  const pathname = usePathname();
  const [badges, setBadges] = useState<SidebarBadges>({
    totalLeads: 0,
    hotLeads: 0,
    tasksDueToday: 0,
  });

  useEffect(() => {
    async function fetchBadges() {
      try {
        const [statsRes, tasksRes] = await Promise.all([
          fetch('/api/leads/stats'),
          fetch('/api/tasks?period=today'),
        ]);
        if (statsRes.ok) {
          const stats = await statsRes.json();
          setBadges((prev) => ({
            ...prev,
            totalLeads: stats.data?.scoreDistribution?.total ?? 0,
            hotLeads: stats.data?.scoreDistribution?.hot ?? 0,
          }));
        }
        if (tasksRes.ok) {
          const tasks = await tasksRes.json();
          setBadges((prev) => ({
            ...prev,
            tasksDueToday: tasks.data?.length ?? 0,
          }));
        }
      } catch {
        // silently fail
      }
    }
    fetchBadges();
  }, []);

  const navItems: NavItem[] = [
    { href: '/dashboard', icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
    { href: '/dashboard/pipeline', icon: <GitBranch size={18} />, label: 'Pipeline' },
    {
      href: '/dashboard/leads',
      icon: <Users size={18} />,
      label: 'Quản lý Lead',
      badge: badges.totalLeads || undefined,
      badgeColor: 'bg-blue text-white',
    },
    {
      href: '/dashboard/hot-leads',
      icon: <Flame size={18} />,
      label: 'Lead Nóng',
      badge: badges.hotLeads || undefined,
      badgeColor: 'bg-nl-red text-white',
    },
    {
      href: '/dashboard/follow-up',
      icon: <Calendar size={18} />,
      label: 'Follow-up hôm nay',
      badge: badges.tasksDueToday || undefined,
      badgeColor: 'bg-gold text-white',
    },
    { href: '/dashboard/spin', icon: <MessageSquare size={18} />, label: 'SPIN Script' },
    { href: '/dashboard/objections', icon: <Shield size={18} />, label: 'Xử lý từ chối' },
    { href: '/dashboard/scoring', icon: <Star size={18} />, label: 'Lead Scoring' },
  ];

  return (
    <aside className="fixed left-0 top-0 h-full w-60 bg-navy text-white flex flex-col z-40">
      {/* Logo */}
      <div className="px-5 py-5 border-b border-blue/30">
        <div className="flex items-center gap-2">
          <span className="text-2xl">🎓</span>
          <span className="font-bold text-lg leading-tight">CRM Học Viên</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                'flex items-center gap-3 px-5 py-3 text-sm font-medium transition-colors relative',
                isActive
                  ? 'bg-blue text-white'
                  : 'text-blue-100 hover:bg-blue/20 hover:text-white'
              )}
            >
              <span className="flex-shrink-0">{item.icon}</span>
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge !== undefined && item.badge > 0 && (
                <span
                  className={cn(
                    'inline-flex items-center justify-center rounded-full text-xs font-bold px-1.5 min-w-[20px] h-5',
                    item.badgeColor ?? 'bg-gray-500 text-white'
                  )}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Footer */}
      <div className="px-5 py-3 border-t border-blue/30">
        <p className="text-xs text-blue-200">v1.0 · CRM Học Viên</p>
      </div>
    </aside>
  );
}
