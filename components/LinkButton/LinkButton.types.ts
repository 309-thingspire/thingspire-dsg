import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';

export type LinkButtonTarget = 'default' | 'destructive' | 'brand';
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
  /** Draws a faint 1px underline in every state (full strength on hover) — for links set inside running text, where colour alone does not mark them. */
  underline?: boolean;
  /**
   * Without `href` the component renders a `<button>` (an in-page action, not a URL); this is its `type`.
   * Defaults to `'button'`.
   */
  htmlType?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
}
