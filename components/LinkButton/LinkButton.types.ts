import type { AnchorHTMLAttributes, ReactNode } from 'react';

export type LinkButtonTarget = 'default' | 'destructive';
export type LinkButtonSize = 'sm' | 'md';
export type LinkButtonVisualState = 'default' | 'hover' | 'focus' | 'disabled';

export interface LinkButtonProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'color'> {
  target?: LinkButtonTarget;
  size?: LinkButtonSize;
  forceState?: LinkButtonVisualState;
  disabled?: boolean;
  leadIcon?: ReactNode;
  tailIcon?: ReactNode;
  showLeadIcon?: boolean;
  showTailIcon?: boolean;
  badge?: ReactNode;
  showBadge?: boolean;
  badgeLabel?: string | number;
  inline?: boolean;
}
