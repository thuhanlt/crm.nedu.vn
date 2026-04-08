import { Check, Clock, Bot, MessageSquare, Mail } from 'lucide-react';

interface AutomationStatusProps {
  hotAlertsToday?: number;
  leadsInZaloChain?: number;
  leadsInEmailChain?: number;
}

export default function AutomationStatus({
  hotAlertsToday = 3,
  leadsInZaloChain = 12,
  leadsInEmailChain = 8,
}: AutomationStatusProps) {
  const timeline = [
    {
      day: 'D+1',
      label: 'Zalo OA chào hỏi',
      status: 'done',
      icon: <MessageSquare size={16} />,
      color: 'bg-green-100 text-nl-green',
      statusLabel: '✅ Đã gửi',
    },
    {
      day: 'D+3',
      label: 'Zalo OA follow-up câu hỏi',
      status: 'done',
      icon: <MessageSquare size={16} />,
      color: 'bg-green-100 text-nl-green',
      statusLabel: '✅ Đã gửi',
    },
    {
      day: 'D+5',
      label: 'Email case study',
      status: 'waiting',
      icon: <Mail size={16} />,
      color: 'bg-yellow-100 text-yellow-700',
      statusLabel: '⏳ Chờ',
    },
    {
      day: 'D+7',
      label: 'Email + Zalo tổng hợp',
      status: 'auto',
      icon: <Bot size={16} />,
      color: 'bg-blue-100 text-blue',
      statusLabel: '🤖 Tự động',
    },
  ];

  return (
    <div className="space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div className="bg-purple-50 border border-purple-100 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <MessageSquare size={16} className="text-purple-600" />
            <span className="text-xs font-semibold text-purple-600">Zalo OA Chain</span>
          </div>
          <p className="text-2xl font-bold text-purple-700 font-mono">{leadsInZaloChain}</p>
          <p className="text-xs text-gray-500">lead đang nhận D+1/3/7</p>
        </div>
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Mail size={16} className="text-blue" />
            <span className="text-xs font-semibold text-blue">Email Nurturing</span>
          </div>
          <p className="text-2xl font-bold text-blue font-mono">{leadsInEmailChain}</p>
          <p className="text-xs text-gray-500">lead trong chuỗi email</p>
        </div>
        <div className="bg-red-50 border border-red-100 rounded-xl p-4">
          <div className="flex items-center gap-2 mb-1">
            <Bot size={16} className="text-nl-red" />
            <span className="text-xs font-semibold text-nl-red">HOT Alert</span>
          </div>
          <p className="text-2xl font-bold text-nl-red font-mono">{hotAlertsToday}</p>
          <p className="text-xs text-gray-500">trigger đã gửi hôm nay</p>
        </div>
      </div>

      {/* Timeline */}
      <div>
        <h3 className="text-sm font-bold text-navy mb-3">Chuỗi Automation D+1 / D+3 / D+7</h3>
        <div className="space-y-2">
          {timeline.map((step, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-white rounded-xl border border-gray-100 p-4"
            >
              <div className={`w-12 text-center py-1 rounded-lg text-xs font-bold ${step.color}`}>
                {step.day}
              </div>
              <div className="flex-shrink-0 text-gray-400">{step.icon}</div>
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-700">{step.label}</p>
              </div>
              <span className="text-xs text-gray-500 whitespace-nowrap">{step.statusLabel}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
