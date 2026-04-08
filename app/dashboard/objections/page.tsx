import ObjectionCard from '@/components/objections/ObjectionCard';
import { OBJECTIONS } from '@/lib/constants';

export default function ObjectionsPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-navy">🛡️ Kịch Bản Xử Lý Từ Chối</h1>
        <p className="text-sm text-gray-500">
          5 tình huống từ chối phổ biến nhất — cách phản hồi sai và đúng
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {OBJECTIONS.map((objection) => (
          <ObjectionCard key={objection.id} objection={objection} />
        ))}
      </div>
    </div>
  );
}
