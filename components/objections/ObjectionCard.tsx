import { X, Check, Lightbulb } from 'lucide-react';
import { cn } from '@/lib/utils';

interface Objection {
  id: string;
  title: string;
  quote: string;
  color: string;
  wrong: string;
  right: string;
  tip: string;
}

interface ObjectionCardProps {
  objection: Objection;
}

export default function ObjectionCard({ objection }: ObjectionCardProps) {
  return (
    <div
      className={cn(
        'bg-white rounded-xl shadow-sm border border-gray-100 border-l-4 p-5',
        objection.color
      )}
    >
      {/* Title + Quote */}
      <h3 className="font-bold text-navy text-base mb-1">{objection.title}</h3>
      <p className="text-gray-500 text-sm italic mb-4">{objection.quote}</p>

      {/* Wrong */}
      <div className="mb-3">
        <div className="flex items-center gap-1.5 mb-1.5">
          <div className="w-5 h-5 bg-nl-red/10 rounded-full flex items-center justify-center flex-shrink-0">
            <X size={12} className="text-nl-red" />
          </div>
          <p className="text-xs font-bold text-nl-red uppercase tracking-wider">Cách phản hồi SAI</p>
        </div>
        <p className="text-sm text-gray-600 bg-red-50 rounded-lg p-3 leading-relaxed">
          {objection.wrong}
        </p>
      </div>

      {/* Right */}
      <div className="mb-3">
        <div className="flex items-center gap-1.5 mb-1.5">
          <div className="w-5 h-5 bg-nl-green/10 rounded-full flex items-center justify-center flex-shrink-0">
            <Check size={12} className="text-nl-green" />
          </div>
          <p className="text-xs font-bold text-nl-green uppercase tracking-wider">Cách phản hồi ĐÚNG</p>
        </div>
        <p className="text-sm text-gray-700 bg-green-50 rounded-lg p-3 leading-relaxed">
          {objection.right}
        </p>
      </div>

      {/* Tip */}
      <div className="flex items-start gap-2 bg-blue-50 rounded-lg p-3">
        <Lightbulb size={15} className="text-blue flex-shrink-0 mt-0.5" />
        <p className="text-xs text-blue-800 leading-relaxed">
          <strong>Chiến thuật:</strong> {objection.tip}
        </p>
      </div>
    </div>
  );
}
