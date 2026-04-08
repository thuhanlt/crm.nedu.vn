import { cn } from '@/lib/utils';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface KPICardProps {
  title: string;
  value: string | number;
  delta?: number;
  deltaLabel?: string;
  subtitle?: string;
  icon?: React.ReactNode;
  className?: string;
}

export default function KPICard({
  title,
  value,
  delta,
  deltaLabel = 'so tháng trước',
  subtitle,
  icon,
  className,
}: KPICardProps) {
  const isPositive = (delta ?? 0) >= 0;

  return (
    <div className={cn('bg-white rounded-xl shadow-sm p-5 border border-gray-100', className)}>
      <div className="flex items-start justify-between mb-2">
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        {icon && <div className="text-blue">{icon}</div>}
      </div>
      <div className="text-3xl font-bold text-navy font-mono mb-2">{value}</div>
      {delta !== undefined && (
        <div className="flex items-center gap-1">
          {isPositive ? (
            <TrendingUp size={14} className="text-nl-green" />
          ) : (
            <TrendingDown size={14} className="text-nl-red" />
          )}
          <span
            className={cn(
              'text-xs font-semibold',
              isPositive ? 'text-nl-green' : 'text-nl-red'
            )}
          >
            {isPositive ? '+' : ''}{delta}%
          </span>
          <span className="text-xs text-gray-400">{deltaLabel}</span>
        </div>
      )}
      {subtitle && <p className="text-xs text-gray-400 mt-1">{subtitle}</p>}
    </div>
  );
}
