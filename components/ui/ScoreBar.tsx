import { cn } from '@/lib/utils';

interface ScoreBarProps {
  score: number;
  showNumber?: boolean;
  className?: string;
}

export default function ScoreBar({ score, showNumber = true, className }: ScoreBarProps) {
  const barColor =
    score >= 70 ? 'bg-nl-red' : score >= 31 ? 'bg-gold' : 'bg-gray-400';

  return (
    <div className={cn('flex items-center gap-2', className)}>
      <div className="flex-1 bg-gray-200 rounded-full h-2 min-w-[60px]">
        <div
          className={cn('h-2 rounded-full transition-all', barColor)}
          style={{ width: `${score}%` }}
        />
      </div>
      {showNumber && (
        <span
          className={cn(
            'font-mono text-xs font-semibold w-8 text-right',
            score >= 70 ? 'text-nl-red' : score >= 31 ? 'text-gold' : 'text-gray-500'
          )}
        >
          {score}
        </span>
      )}
    </div>
  );
}
