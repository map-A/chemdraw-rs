import { notificationStore } from '../store/notificationStore';
import type {
  NotificationAction,
  NotificationItem,
  NotificationOptions,
  NotificationType,
} from '../types/notification';

class NotificationService {
  private generateId(): string {
    return `notif_${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;
  }

  public notify(
    type: NotificationType,
    message: string,
    options?: NotificationOptions
  ): string {
    const id = options?.id || this.generateId();

    // Default timeouts: 4500ms for info & success, 0 (sticky) for warning & error
    const defaultTimeout = type === 'info' || type === 'success' ? 4500 : 0;
    const timeout = options?.timeout !== undefined ? options.timeout : defaultTimeout;

    const item: NotificationItem = {
      id,
      type,
      message,
      title: options?.title,
      source: options?.source,
      timestamp: Date.now(),
      actions: options?.actions,
      timeout,
      read: false,
    };

    notificationStore.addNotification(item);
    return id;
  }

  public info(message: string, options?: NotificationOptions): string {
    return this.notify('info', message, options);
  }

  public success(message: string, options?: NotificationOptions): string {
    return this.notify('success', message, options);
  }

  public warn(message: string, options?: NotificationOptions): string {
    return this.notify('warning', message, options);
  }

  public warning(message: string, options?: NotificationOptions): string {
    return this.warn(message, options);
  }

  public error(message: string, options?: NotificationOptions): string {
    return this.notify('error', message, options);
  }

  public dismiss(id: string): void {
    notificationStore.dismissToast(id);
  }

  public clearAll(): void {
    notificationStore.clearAllHistory();
  }
}

export const notificationService = new NotificationService();
