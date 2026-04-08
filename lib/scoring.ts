import { AddLeadForm } from './types';
import { SCORING_CRITERIA } from './constants';

export function calculateInitialScore(form: AddLeadForm): number {
  let score = 0;

  // Channel score
  const channelPoints: Record<string, number> = {
    referral: 30,
    google_search: 25,
    facebook_ads: 10,
    zalo: 8,
    tiktok: 8,
    other: 0,
  };
  score += channelPoints[form.channel ?? 'other'] ?? 0;

  // Info completeness
  if (form.name && form.phone) score += 15;
  if (form.email) score += 10;
  if (form.job && form.need && form.need !== 'unclear') score += 20;

  return Math.min(score, 100);
}

export function calculateChecklistScore(checkedIds: string[]): number {
  const allItems = [
    ...SCORING_CRITERIA.info.items,
    ...SCORING_CRITERIA.channel.items,
    ...SCORING_CRITERIA.behavior.items,
  ];
  return Math.min(
    checkedIds.reduce((sum, id) => {
      const item = allItems.find((i) => i.id === id);
      return sum + (item?.points ?? 0);
    }, 0),
    100
  );
}
