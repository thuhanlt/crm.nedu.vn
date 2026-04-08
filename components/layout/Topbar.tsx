'use client';

import { useState, useEffect } from 'react';
import { Bell, Search, Plus, LogOut } from 'lucide-react';
import Avatar from '@/components/ui/Avatar';
import { cn } from '@/lib/utils';

interface TopbarProps {
  title: string;
  onAddLead?: () => void;
  onSearch?: (q: string) => void;
}

export default function Topbar({ title, onAddLead, onSearch }: TopbarProps) {
  const [hotCount, setHotCount] = useState(0);
  const [userName, setUserName] = useState('Minh Anh');
  const [searchValue, setSearchValue] = useState('');

  useEffect(() => {
    fetch('/api/leads/stats')
      .then((r) => r.json())
      .then((d) => setHotCount(d.data?.scoreDistribution?.hot ?? 0))
      .catch(() => {});

    const stored = localStorage.getItem('nedu_user');
    if (stored) {
      try {
        const u = JSON.parse(stored);
        setUserName(u.full_name ?? 'User');
      } catch {}
    }
  }, []);

  function handleSearch(e: React.ChangeEvent<HTMLInputElement>) {
    setSearchValue(e.target.value);
    onSearch?.(e.target.value);
  }

  function handleLogout() {
    localStorage.removeItem('nedu_user');
    window.location.href = '/login';
  }

  return (
    <header className="fixed top-0 left-60 right-0 h-16 bg-white border-b border-gray-200 z-30 flex items-center px-6 gap-4">
      {/* Title */}
      <h2 className="text-lg font-bold text-navy flex-shrink-0">{title}</h2>

      {/* Search */}
      <div className="flex-1 max-w-md relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          placeholder="Tìm lead..."
          value={searchValue}
          onChange={handleSearch}
          className="w-full pl-9 pr-4 py-2 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue focus:border-transparent"
        />
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3 ml-auto">
        {/* Bell */}
        <a href="/dashboard/hot-leads" className="relative p-2 rounded-lg hover:bg-gray-50 transition-colors">
          <Bell size={20} className="text-gray-500" />
          {hotCount > 0 && (
            <span className="absolute -top-0.5 -right-0.5 bg-nl-red text-white text-xs rounded-full w-4 h-4 flex items-center justify-center font-bold">
              {hotCount > 9 ? '9+' : hotCount}
            </span>
          )}
        </a>

        {/* Add Lead */}
        {onAddLead && (
          <button
            onClick={onAddLead}
            className="flex items-center gap-1.5 bg-blue text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-teal transition-colors"
          >
            <Plus size={16} />
            Thêm Lead
          </button>
        )}

        {/* Avatar & Logout */}
        <div className="flex items-center gap-2">
          <Avatar name={userName} size="sm" />
          <span className="text-sm font-medium text-gray-700 hidden md:block">{userName}</span>
          <button
            onClick={handleLogout}
            className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition-colors"
            title="Đăng xuất"
          >
            <LogOut size={16} />
          </button>
        </div>
      </div>
    </header>
  );
}
