'use client';

import { useEffect, useState } from 'react';
import { Users, TrendingUp, CheckCircle, DollarSign } from 'lucide-react';
import KPICard from '@/components/dashboard/KPICard';
import AlertBanner from '@/components/dashboard/AlertBanner';
import PipelineChart from '@/components/dashboard/PipelineChart';
import ScoreDonut from '@/components/dashboard/ScoreDonut';
import RecentLeadsTable from '@/components/dashboard/RecentLeadsTable';
import { KPIData, PipelineStats, ScoreDistribution, Lead } from '@/lib/types';
import { formatCurrency } from '@/lib/utils';

interface StatsData {
  kpi: KPIData;
  pipeline: PipelineStats;
  scoreDistribution: ScoreDistribution;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<StatsData | null>(null);
  const [recentLeads, setRecentLeads] = useState<Lead[]>([]);
  const [hotLeads, setHotLeads] = useState<Lead[]>([]);
  const [tasksDueToday, setTasksDueToday] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const [statsRes, leadsRes, tasksRes] = await Promise.all([
          fetch('/api/leads/stats'),
          fetch('/api/leads'),
          fetch('/api/tasks?period=today'),
        ]);

        if (statsRes.ok) {
          const d = await statsRes.json();
          setStats(d.data);
          // Fetch hot leads
          const hotRes = await fetch('/api/leads/hot');
          if (hotRes.ok) {
            const hd = await hotRes.json();
            setHotLeads(hd.data ?? []);
          }
        }
        if (leadsRes.ok) {
          const d = await leadsRes.json();
          const sorted = [...(d.data ?? [])].sort(
            (a: Lead, b: Lead) =>
              new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
          );
          setRecentLeads(sorted.slice(0, 5));
        }
        if (tasksRes.ok) {
          const d = await tasksRes.json();
          setTasksDueToday(d.data?.length ?? 0);
        }
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  if (loading || !stats) {
    return (
      <div className="p-6 space-y-6 animate-pulse">
        <div className="grid grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <div key={i} className="bg-gray-200 rounded-xl h-28" />
          ))}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="bg-gray-200 rounded-xl h-60" />
          <div className="bg-gray-200 rounded-xl h-60" />
        </div>
      </div>
    );
  }

  const { kpi, pipeline, scoreDistribution } = stats;

  return (
    <div className="p-6 space-y-6">
      <AlertBanner hotLeads={hotLeads} tasksDueToday={tasksDueToday} />

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <KPICard
          title="Tổng Lead Tháng Này"
          value={kpi.totalLeadsThisMonth}
          delta={kpi.totalLeadsDelta}
          icon={<Users size={20} />}
        />
        <KPICard
          title="Đang Tư Vấn"
          value={kpi.activeConsulting}
          delta={kpi.activeConsultingDelta}
          subtitle={`Phản hồi TB: 15 phút`}
          icon={<TrendingUp size={20} />}
        />
        <KPICard
          title="Chốt Đơn Tháng Này"
          value={kpi.closedWonThisMonth}
          delta={undefined}
          subtitle={`Tỉ lệ: ${kpi.closedWonRate}% · Mục tiêu 30%`}
          icon={<CheckCircle size={20} />}
        />
        <KPICard
          title="Doanh Thu Dự Kiến"
          value={formatCurrency(kpi.estimatedRevenue)}
          delta={kpi.estimatedRevenueDelta}
          deltaLabel="so kế hoạch"
          icon={<DollarSign size={20} />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <PipelineChart stats={pipeline} />
        <ScoreDonut distribution={scoreDistribution} />
      </div>

      {/* Recent Leads */}
      <RecentLeadsTable leads={recentLeads} />
    </div>
  );
}
