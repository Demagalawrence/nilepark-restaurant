import React, { createContext, ReactNode, useCallback, useContext, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

type ToastType = 'success' | 'error' | 'info';

interface ToastState {
  message: string;
  type: ToastType;
}

interface ToastContextType {
  toast: ToastState | null;
  showToast: (message: string, type?: ToastType) => void;
  hideToast: () => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const ToastProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [toast, setToast] = useState<ToastState | null>(null);

  const hideToast = useCallback(() => {
    setToast(null);
  }, []);

  const showToast = useCallback((message: string, type: ToastType = 'info') => {
    setToast({ message, type });
  }, []);

  return (
    <ToastContext.Provider value={{ toast, showToast, hideToast }}>
      {children}
      {toast && (
        <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[9999] w-[90%] max-w-[380px]">
          <div
            className={`flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg ${
              toast.type === 'success'
                ? 'bg-[#63A355]'
                : toast.type === 'error'
                  ? 'bg-[#EF4444]'
                  : 'bg-[#11181C]'
            }`}
          >
            {toast.type === 'success' && <CheckCircle2 size={20} className="text-white shrink-0" />}
            {toast.type === 'error' && <AlertCircle size={20} className="text-white shrink-0" />}
            {toast.type === 'info' && <Info size={20} className="text-white shrink-0" />}
            <p className="flex-1 text-sm font-medium text-white">{toast.message}</p>
            <button onClick={hideToast} className="text-white/80 hover:text-white">
              <X size={16} />
            </button>
          </div>
        </div>
      )}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider');
  }
  return context;
};
