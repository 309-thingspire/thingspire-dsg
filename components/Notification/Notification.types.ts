import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';

export const NOTIFICATION_SIZE_OPTIONS = ['md', 'sm'] as const;
export const NOTIFICATION_STATUS_OPTIONS = ['info', 'warning', 'destructive', 'success'] as const;

export type NotificationSize = (typeof NOTIFICATION_SIZE_OPTIONS)[number];
export type NotificationStatus = (typeof NOTIFICATION_STATUS_OPTIONS)[number];

export interface NotificationProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  size?: NotificationSize;
  status?: NotificationStatus;
  title?: string;
  description?: string;
  showLeadIcon?: boolean;
  showTailIcon?: boolean;
  showActions?: boolean;
  leadIcon?: ReactNode;
  tailIcon?: ReactNode;
  primaryAction?: ReactNode;
  secondaryAction?: ReactNode;
  primaryActionLabel?: string;
  secondaryActionLabel?: string;
  dismissAriaLabel?: string;
  onPrimaryActionClick?: MouseEventHandler<HTMLButtonElement>;
  onSecondaryActionClick?: MouseEventHandler<HTMLButtonElement>;
  onDismiss?: MouseEventHandler<HTMLButtonElement>;
}
