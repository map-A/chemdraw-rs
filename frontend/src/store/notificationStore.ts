import { useState, useEffect } from 'react';
import type { NotificationItem } from '../types/notification';

const MAX_TOASTS = 5;
const MAX_HISTORY = 100;

class NotificationStoreManager {
  private listeners = new Set<() => void>();

  public activeToasts: NotificationItem[] = [];
  public history: NotificationItem[] = [];
  public isCenterOpen: boolean = false;
  public unreadCount: number = 0;

  public subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  private notify() {
    this.listeners.forEach((cb) => cb());
  }

  public addNotification(item: NotificationItem) {
    const filteredToasts = this.activeToasts.filter((t) => t.id !== item.id);
    this.activeToasts = [item, ...filteredToasts].slice(0, MAX_TOASTS);

    const filteredHistory = this.history.filter((h) => h.id !== item.id);
    this.history = [item, ...filteredHistory].slice(0, MAX_HISTORY);

    if (!this.isCenterOpen) {
      this.unreadCount += 1;
    }
    this.notify();
  }

  public dismissToast(id: string) {
    this.activeToasts = this.activeToasts.filter((t) => t.id !== id);
    this.notify();
  }

  public removeHistoryItem(id: string) {
    this.history = this.history.filter((h) => h.id !== id);
    this.activeToasts = this.activeToasts.filter((t) => t.id !== id);
    this.notify();
  }

  public clearAllHistory() {
    this.history = [];
    this.activeToasts = [];
    this.unreadCount = 0;
    this.notify();
  }

  public toggleCenter(open?: boolean) {
    this.isCenterOpen = open !== undefined ? open : !this.isCenterOpen;
    if (this.isCenterOpen) {
      this.unreadCount = 0;
    }
    this.notify();
  }

  public markAllAsRead() {
    this.unreadCount = 0;
    this.notify();
  }
}

export const notificationStore = new NotificationStoreManager();

export function useNotificationStore() {
  const [, setTick] = useState(0);

  useEffect(() => {
    return notificationStore.subscribe(() => {
      setTick((t) => t + 1);
    });
  }, []);

  return notificationStore;
}
