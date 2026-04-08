'use client';

import { AppProvider } from '@/lib/context';
import MSWProvider from '@/components/providers/MSWProvider';
import ToastContainer from '@/components/ui/Toast';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AppProvider>
      <MSWProvider>
        {children}
        <ToastContainer />
      </MSWProvider>
    </AppProvider>
  );
}
