import React, { useEffect, useRef } from 'react';
import { useNotificationStore } from '../../store/notificationStore';
import { useTranslation } from '../../i18n';
import type { NotificationItem } from '../../types/notification';
import {
  Bell,
  X,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Info,
  CheckCheck,
} from 'lucide-react';

export const NotificationCenter: React.FC = () => {
  const { t } = useTranslation();
  const store = useNotificationStore();
  const popoverRef = useRef<HTMLDivElement>(null);

  // Close on outside click or escape
  useEffect(() => {
    if (!store.isCenterOpen) return;

    const handleMouseDown = (e: MouseEvent) => {
      if (popoverRef.current && !popoverRef.current.contains(e.target as Node)) {
        // Check if the click target is the status bar bell icon
        const bellElement = document.querySelector('[data-role="notification-bell"]');
        if (bellElement && bellElement.contains(e.target as Node)) {
          return;
        }
        store.toggleCenter(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        store.toggleCenter(false);
      }
    };

    document.addEventListener('mousedown', handleMouseDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleMouseDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [store.isCenterOpen, store]);

  if (!store.isCenterOpen) return null;

  const getIcon = (type: NotificationItem['type']) => {
    switch (type) {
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

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div
      ref={popoverRef}
      className="fixed bottom-8 right-3 z-50 w-[380px] max-h-[480px] bg-white/95 backdrop-blur-md rounded-xl border border-slate-200/90 shadow-2xl flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-3 duration-150 select-none"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-3.5 py-2.5 border-b border-slate-100 bg-slate-50/70">
        <div className="flex items-center gap-2">
          <Bell className="w-4 h-4 text-sky-600" />
          <span className="font-semibold text-xs text-slate-800">
            {t('notifications.title', 'Notifications')}
          </span>
          <span className="text-[10px] bg-sky-100 text-sky-700 px-1.5 py-0.2 rounded-full font-mono font-medium">
            {store.history.length}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {store.history.length > 0 && (
            <button
              onClick={() => store.clearAllHistory()}
              className="text-slate-400 hover:text-rose-600 p-1 rounded-md hover:bg-slate-100 transition-colors"
              title={t('notifications.clear_all', 'Clear All')}
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            onClick={() => store.toggleCenter(false)}
            className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100 transition-colors"
            title={t('common.close', 'Close')}
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Content list */}
      <div className="flex-1 overflow-y-auto p-2.5 flex flex-col gap-2 max-h-[400px]">
        {store.history.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-12 text-slate-400 text-xs gap-2">
            <CheckCheck className="w-7 h-7 text-slate-300 stroke-[1.5]" />
            <span>{t('notifications.empty', 'No notifications')}</span>
          </div>
        ) : (
          store.history.map((item) => (
            <div
              key={item.id}
              className="p-2.5 bg-slate-50/80 hover:bg-slate-50 border border-slate-100 hover:border-slate-200/80 rounded-lg flex flex-col gap-1.5 text-xs transition-colors group shadow-2xs"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2 overflow-hidden">
                  {getIcon(item.type)}
                  <div className="flex flex-col">
                    {item.title && (
                      <span className="font-semibold text-slate-800 text-xs">
                        {item.title}
                      </span>
                    )}
                    <span className="text-slate-600 break-words leading-relaxed select-text font-normal">
                      {item.message}
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => store.removeHistoryItem(item.id)}
                  className="opacity-0 group-hover:opacity-100 text-slate-400 hover:text-slate-600 p-0.5 rounded hover:bg-slate-200/60 transition-all shrink-0"
                  title={t('notifications.remove', 'Remove')}
                >
                  <X className="w-3 h-3" />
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
                          store.removeHistoryItem(item.id);
                        }
                      }}
                      className={`px-2 py-0.5 rounded text-[11px] font-medium transition-colors ${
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

              <div className="flex items-center justify-between text-[10px] text-slate-400 pt-0.5">
                <span className="font-mono">{formatTime(item.timestamp)}</span>
                {item.source && (
                  <span className="bg-slate-100 px-1 py-0.2 rounded font-mono text-slate-500">
                    {item.source}
                  </span>
                )}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
