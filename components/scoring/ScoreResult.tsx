import { SCORE_CONFIG, SCORE_THRESHOLD } from '@/lib/constants';
import { ScoreLabel } from '@/lib/types';
import { cn } from '@/lib/utils';

interface ScoreResultProps {
  score: number;
  label: ScoreLabel;
}

export default function ScoreResult({ score, label }: ScoreResultProps) {
  const config = SCORE_CONFIG[label];

  const colorClass =
    label === 'hot'
      ? 'text-nl-red'
      : label === 'warm'
      ? 'text-gold'
      : 'text-gray-500';

  const bgClass =
    label === 'hot'
      ? 'bg-red-50 border-nl-red/30'
      : label === 'warm'
      ? 'bg-orange-50 border-gold/30'
      : 'bg-gray-50 border-gray-200';

  const thresholds = [
    { range: '≥ 70 điểm', label: '🔥 Lead Nóng', action: 'Gọi ngay trong 2 giờ', color: 'text-nl-red bg-red-50' },
    { range: '31 – 69 điểm', label: '🌡️ Lead Ấm', action: 'Tiếp tục nurturing D+1/3/7', color: 'text-gold bg-orange-50' },
    { range: '≤ 30 điểm', label: '❄️ Lead Lạnh', action: 'Chuỗi tự động, ít ưu tiên', color: 'text-gray-500 bg-gray-50' },
  ];

  return (
    <div className="space-y-4">
      {/* Score Display */}
      <div className={cn('bg-white rounded-xl shadow-sm border p-6 text-center', bgClass)}>
        <div className={cn('font-mono font-bold leading-none mb-2', colorClass)} style={{ fontSize: '72px' }}>
          {score}
        </div>
        <div className="text-3xl mb-2">{config.emoji}</div>
        <h2 className={cn('text-xl font-bold mb-1', colorClass)}>{config.label}</h2>
        <p className="text-sm text-gray-500">{config.action}</p>
      </div>

      {/* Threshold Reference */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
        <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-3">
          Bảng ngưỡng hành động
        </h3>
        <div className="space-y-2">
          {thresholds.map((t) => (
            <div
              key={t.range}
              className={cn(
                'flex items-center justify-between rounded-lg p-2.5 text-sm',
                t.color
              )}
            >
              <div>
                <span className="font-bold">{t.label}</span>
                <span className="text-xs ml-2 opacity-70">({t.range})</span>
              </div>
              <span className="text-xs font-medium opacity-80 hidden sm:block">{t.action}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
