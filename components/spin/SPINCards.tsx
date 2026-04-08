import { SPIN_CONFIG } from '@/lib/constants';

export default function SPINCards() {
  const spins = [
    SPIN_CONFIG.s,
    SPIN_CONFIG.p,
    SPIN_CONFIG.i,
    SPIN_CONFIG.n,
  ];

  return (
    <div className="space-y-4">
      {spins.map((spin) => (
        <div
          key={spin.key}
          className={`bg-white rounded-xl shadow-sm border-l-4 border border-gray-100 p-5 ${spin.color}`}
        >
          <div className="flex items-start gap-4">
            {/* Letter */}
            <div
              className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl font-bold ${spin.bgColor} ${spin.textColor}`}
            >
              {spin.label}
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <div className="mb-2">
                <h3 className={`font-bold text-base ${spin.textColor}`}>{spin.title}</h3>
                <p className="text-xs text-gray-500">{spin.titleVi}</p>
              </div>

              <ul className="space-y-2">
                {spin.questions.map((q, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className={`text-xs font-bold mt-0.5 flex-shrink-0 ${spin.textColor}`}>
                      {i + 1}.
                    </span>
                    <p className="text-sm text-gray-700 leading-relaxed">{q}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
