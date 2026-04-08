'use client';

import { useEffect } from 'react';
import { CheckCircle, XCircle, Info, X } from 'lucide-react';
import { useToast, Toast, ToastType } from '@/lib/context';
import { cn } from '@/lib/utils';

const icons: Record<ToastType, React.ReactNode> = {
  success: <CheckCircle size={18} className="text-nl-green" />,
  error: <XCircle size={18} className="text-nl-red" />,
  info: <Info size={18} className="text-blue" />,
};

const bgColors: Record<ToastType, string> = {
  success: 'border-l-4 border-nl-green bg-green-50',
  error: 'border-l-4 border-nl-red bg-red-50',
  info: 'border-l-4 border-blue bg-blue-50',
};

function ToastItem({ toast }: { toast: Toast }) {
  const { removeToast } = useToast();

  return (
    <div
      className={cn(
        'flex items-start gap-3 p-4 rounded-lg shadow-md w-80 text-sm animate-in slide-in-from-right-full',
        bgColors[toast.type]
      )}
    >
      <div className="flex-shrink-0 mt-0.5">{icons[toast.type]}</div>
      <p className="flex-1 text-gray-800">{toast.message}</p>
      <button
        onClick={() => removeToast(toast.id)}
        className="flex-shrink-0 text-gray-400 hover:text-gray-600"
      >
        <X size={16} />
      </button>
    </div>
  );
}

export default function ToastContainer() {
  const { toasts } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  );
}
