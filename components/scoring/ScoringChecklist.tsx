'use client';

import { SCORING_CRITERIA } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface ScoringChecklistProps {
  checkedIds: string[];
  onToggle: (id: string) => void;
}

export default function ScoringChecklist({ checkedIds, onToggle }: ScoringChecklistProps) {
  const groups = [
    { ...SCORING_CRITERIA.info, color: 'text-blue border-blue' },
    { ...SCORING_CRITERIA.channel, color: 'text-gold border-gold' },
    { ...SCORING_CRITERIA.behavior, color: 'text-nl-green border-nl-green' },
  ];

  return (
    <div className="space-y-5">
      {groups.map((group) => (
        <div key={group.title} className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <h3 className={cn('text-sm font-bold mb-3 pb-2 border-b', group.color)}>
            {group.title}
          </h3>
          <div className="space-y-2.5">
            {group.items.map((item) => {
              const checked = checkedIds.includes(item.id);
              return (
                <label
                  key={item.id}
                  className="flex items-center gap-3 cursor-pointer group"
                >
                  <input
                    type="checkbox"
                    checked={checked}
                    onChange={() => onToggle(item.id)}
                    className="w-4 h-4 accent-navy rounded cursor-pointer"
                  />
                  <span
                    className={cn(
                      'flex-1 text-sm transition-colors',
                      checked ? 'text-navy font-medium' : 'text-gray-600 group-hover:text-gray-800'
                    )}
                  >
                    {item.label}
                  </span>
                  <span
                    className={cn(
                      'text-xs font-bold px-2 py-0.5 rounded-full',
                      checked
                        ? 'bg-nl-green/10 text-nl-green'
                        : 'bg-gray-100 text-gray-500'
                    )}
                  >
                    +{item.points}
                  </span>
                </label>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
