import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';

export const NOTIFICATION_SIZE_OPTIONS = ['md', 'sm'] as const;
export const NOTIFICATION_STATUS_OPTIONS = ['info', 'warning', 'destructive', 'success'] as const;

export type NotificationSize = (typeof NOTIFICATION_SIZE_OPTIONS)[number];
export type NotificationStatus = (typeof NOTIFICATION_STATUS_OPTIONS)[number];

export interface NotificationProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  size?: NotificationSize;
  status?: NotificationStatus;
  /** Text, or inline content such as a tooltip trigger or a few line spans. */
  title?: ReactNode;
  /** Rendered in `md` only. Text, or inline content. */
  description?: ReactNode;
  /**
   * `true` (default) is the Figma card: 400px wide with the tooltip shadow, for a notification that floats over the page.
   * `false` drops the shadow and fills the container's width, for a notice placed inside a page or panel.
   */
  floating?: boolean;
  /** Keep the title on one line with an ellipsis. Defaults to `true` for `sm` and `false` for `md`. */
  truncateTitle?: boolean;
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
