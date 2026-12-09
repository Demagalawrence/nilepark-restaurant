import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';
import { useToast } from '@/contexts';

export default function Toast() {
  const { toast, hideToast } = useToast();

  if (!toast) return null;

  const Icon = toast.type === 'success' ? CheckCircle2 : toast.type === 'error' ? AlertCircle : Info;

  return (
    <div className="fixed bottom-24 left-1/2 z-[9999] w-[90%] max-w-[380px]">
      <div
        className={`flex items-center gap-3 rounded-2xl px-4 py-3 shadow-lg ${
          toast.type === 'success' ? 'bg-[#63A355]' : toast.type === 'error' ? 'bg-[#EF4444]' : 'bg-[#11181C]'
        }`}
      >
        <Icon size={20} className="shrink-0 text-white" />
        <p className="flex-1 text-sm font-medium text-white">{toast.message}</p>
        <button onClick={hideToast} className="text-white/80 hover:text-white">
          <X size={16} />
        </button>
      </div>
    </div>
  );
}
