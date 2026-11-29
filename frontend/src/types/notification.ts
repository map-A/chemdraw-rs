export type NotificationType = 'info' | 'success' | 'warning' | 'error';

export interface NotificationAction {
  label: string;
  primary?: boolean;
  run: () => void | Promise<void>;
}

export interface NotificationOptions {
  id?: string;
  title?: string;
  source?: string;
  actions?: NotificationAction[];
  timeout?: number;
}

export interface NotificationItem {
  id: string;
  type: NotificationType;
  title?: string;
  message: string;
  source?: string;
  timestamp: number;
  actions?: NotificationAction[];
  timeout?: number;
  read?: boolean;
}
