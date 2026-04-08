'use client';

import { useEffect, useState } from 'react';
import FollowUpCard from '@/components/follow-up/FollowUpCard';
import AutomationStatus from '@/components/follow-up/AutomationStatus';
import { FollowUpTask } from '@/lib/types';

type Tab = 'today' | 'week' | 'auto';

export default function FollowUpPage() {
  const [tab, setTab] = useState<Tab>('today');
  const [todayTasks, setTodayTasks] = useState<FollowUpTask[]>([]);
  const [weekTasks, setWeekTasks] = useState<FollowUpTask[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    setLoading(true);
    try {
      const [todayRes, weekRes] = await Promise.all([
        fetch('/api/tasks?period=today'),
        fetch('/api/tasks?period=week'),
      ]);
      if (todayRes.ok) {
        const d = await todayRes.json();
        setTodayTasks(d.data ?? []);
      }
      if (weekRes.ok) {
        const d = await weekRes.json();
        setWeekTasks(d.data ?? []);
      }
    } finally {
      setLoading(false);
    }
  }

  function handleUpdate(taskId: string, status: 'done' | 'skipped', _reason?: string) {
    setTodayTasks((prev) => prev.filter((t) => t.id !== taskId));
    setWeekTasks((prev) => prev.filter((t) => t.id !== taskId));
  }

  const tabs: Array<{ id: Tab; label: string; count?: number }> = [
    { id: 'today', label: 'Hôm nay', count: todayTasks.length },
    { id: 'week', label: 'Tuần này', count: weekTasks.length },
    { id: 'auto', label: 'Tự động' },
  ];

  const currentTasks = tab === 'today' ? todayTasks : weekTasks;

  return (
    <div className="p-6">
      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 p-1 rounded-xl mb-6 w-fit">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors flex items-center gap-1.5 ${
              tab === t.id
                ? 'bg-white text-navy shadow-sm'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            {t.label}
            {t.count !== undefined && t.count > 0 && (
              <span
                className={`text-xs px-1.5 py-0.5 rounded-full font-bold ${
                  tab === t.id ? 'bg-gold text-white' : 'bg-gray-300 text-gray-600'
                }`}
              >
                {t.count}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {tab !== 'auto' ? (
        <div>
          {loading ? (
            <div className="space-y-3">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-gray-200 rounded-xl h-20 animate-pulse" />
              ))}
            </div>
          ) : currentTasks.length === 0 ? (
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-16 text-center">
              <div className="text-4xl mb-3">✅</div>
              <h2 className="text-lg font-bold text-navy mb-1">
                Không có task nào!
              </h2>
              <p className="text-gray-500 text-sm">
                {tab === 'today' ? 'Hôm nay bạn đã hoàn thành tất cả!' : 'Không có follow-up trong tuần này.'}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {currentTasks.map((task) => (
                <FollowUpCard key={task.id} task={task} onUpdate={handleUpdate} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <AutomationStatus />
      )}
    </div>
  );
}
