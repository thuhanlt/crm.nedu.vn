import { LeadStage } from '@/lib/types';
import { STAGE_CONFIG } from '@/lib/constants';
import { cn } from '@/lib/utils';

interface BadgeProps {
  stage: LeadStage;
  className?: string;
}

export default function Badge({ stage, className }: BadgeProps) {
  const config = STAGE_CONFIG[stage];
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium',
        config.color,
        config.textColor,
        className
      )}
    >
      {config.label}
    </span>
  );
}
