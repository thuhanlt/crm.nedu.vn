import SPINCards from '@/components/spin/SPINCards';
import SPINNoteForm from '@/components/spin/SPINNoteForm';

export default function SPINPage() {
  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-xl font-bold text-navy">💬 SPIN Script</h1>
        <p className="text-sm text-gray-500">Kịch bản câu hỏi tư vấn chuẩn + ghi chú thực chiến</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* SPIN Cards - 60% */}
        <div className="lg:col-span-3">
          <h2 className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-3">
            Câu hỏi SPIN mẫu
          </h2>
          <SPINCards />
        </div>

        {/* Note Form - 40% */}
        <div className="lg:col-span-2">
          <h2 className="text-sm font-bold text-gray-600 uppercase tracking-wider mb-3">
            Ghi chú buổi tư vấn
          </h2>
          <SPINNoteForm />
        </div>
      </div>
    </div>
  );
}
