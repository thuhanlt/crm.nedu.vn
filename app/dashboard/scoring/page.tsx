'use client';

import { useState } from 'react';
import ScoringChecklist from '@/components/scoring/ScoringChecklist';
import ScoreResult from '@/components/scoring/ScoreResult';
import { calculateChecklistScore } from '@/lib/scoring';
import { getScoreLabel } from '@/lib/constants';

export default function ScoringPage() {
  const [checkedIds, setCheckedIds] = useState<string[]>([]);

  function handleToggle(id: string) {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  const score = calculateChecklistScore(checkedIds);
  const label = getScoreLabel(score);

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-navy">⭐ Lead Scoring Calculator</h1>
        <p className="text-sm text-gray-500">
          Tick các tiêu chí — điểm cập nhật real-time
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Checklist — 60% */}
        <div className="lg:col-span-3">
          <ScoringChecklist checkedIds={checkedIds} onToggle={handleToggle} />
        </div>

        {/* Result — 40% */}
        <div className="lg:col-span-2">
          <ScoreResult score={score} label={label} />
        </div>
      </div>
    </div>
  );
}
