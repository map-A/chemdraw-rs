import React, { useEffect, useRef, useState } from 'react';
import { useNotificationStore } from '../../store/notificationStore';
import { useTranslation } from '../../i18n';
import type { NotificationItem } from '../../types/notification';
import {
  Info,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  X,
} from 'lucide-react';

interface ToastCardProps {
  item: NotificationItem;
  onDismiss: (id: string) => void;
}

const ToastCard: React.FC<ToastCardProps> = ({ item, onDismiss }) => {
  const { t } = useTranslation();
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!item.timeout || item.timeout <= 0) return;
    if (isPaused) {
      if (timerRef.current) clearTimeout(timerRef.current);
      return;
    }

    timerRef.current = setTimeout(() => {
      onDismiss(item.id);
    }, item.timeout);

    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [item.id, item.timeout, isPaused, onDismiss]);

  const getIcon = () => {
    switch (item.type) {
      case 'success':
        return <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />;
      case 'warning':
        return <AlertTriangle className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />;
      case 'error':
        return <XCircle className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />;
      case 'info':
      default:
        return <Info className="w-4 h-4 text-sky-600 shrink-0 mt-0.5" />;
    }
  };

  const getBorderColor = () => {
    switch (item.type) {
      case 'success':
        return 'border-emerald-200 hover:border-emerald-300';
      case 'warning':
        return 'border-amber-200 hover:border-amber-300';
      case 'error':
        return 'border-rose-200 hover:border-rose-300';
      case 'info':
      default:
        return 'border-sky-200 hover:border-sky-300';
    }
  };

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className={`relative w-[360px] bg-white/95 backdrop-blur-md text-slate-800 rounded-lg border ${getBorderColor()} shadow-xl hover:shadow-2xl p-3 text-xs transition-all duration-200 animate-in fade-in slide-in-from-bottom-2 flex flex-col gap-2`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2.5 overflow-hidden">
          {getIcon()}
          <div className="flex flex-col">
            {item.title && (
              <span className="font-semibold text-slate-900 text-xs">
                {item.title}
              </span>
            )}
            <span className="text-slate-600 break-words leading-relaxed select-text font-normal">
              {item.message}
            </span>
          </div>
        </div>
        <button
          onClick={() => onDismiss(item.id)}
          className="text-slate-400 hover:text-slate-600 p-0.5 rounded-md hover:bg-slate-100 transition-colors shrink-0"
          title={t('common.close', 'Close')}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {item.actions && item.actions.length > 0 && (
        <div className="flex items-center justify-end gap-1.5 pt-1 border-t border-slate-100">
          {item.actions.map((action, idx) => (
            <button
              key={idx}
              onClick={async () => {
                try {
                  await action.run();
                } finally {
                  onDismiss(item.id);
                }
              }}
              className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                action.primary
                  ? 'bg-sky-600 hover:bg-sky-500 text-white shadow-2xs'
                  : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
              }`}
            >
              {action.label}
            </button>
          ))}
        </div>
      )}

      {item.source && (
        <span className="text-[9px] text-slate-400 self-end font-mono">
          {item.source}
        </span>
      )}
    </div>
  );
};

export const NotificationToaster: React.FC = () => {
  const store = useNotificationStore();

  if (store.activeToasts.length === 0) return null;

  return (
    <div className="fixed bottom-8 right-3 z-50 flex flex-col gap-2 pointer-events-auto">
      {store.activeToasts.map((item) => (
        <ToastCard key={item.id} item={item} onDismiss={(id) => store.dismissToast(id)} />
      ))}
    </div>
  );
};
