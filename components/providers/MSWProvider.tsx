'use client';

import { useEffect, useState } from 'react';

export default function MSWProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') {
      setReady(true);
      return;
    }

    async function initMSW() {
      try {
        const { worker } = await import('@/mocks/browser');
        await worker.start({
          onUnhandledRequest: 'bypass',
          serviceWorker: {
            url: '/mockServiceWorker.js',
          },
        });
      } catch (e) {
        console.warn('MSW failed to start:', e);
      } finally {
        setReady(true);
      }
    }

    initMSW();
  }, []);

  if (!ready) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-2">🎓</div>
          <p className="text-navy font-semibold">Đang khởi động CRM...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
