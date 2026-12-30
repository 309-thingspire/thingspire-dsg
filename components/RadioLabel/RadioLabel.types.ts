import type { CSSProperties } from 'react';

import type { RadioVisualState } from '../Radio/Radio.types';

export type RadioLabelSize = 'sm' | 'md';

export type RadioLabelVisualState = RadioVisualState;

export interface RadioLabelProps {
  id?: string;
  /** Sends the value with the surrounding form while selected. */
  name?: string;
  /** Value sent with `name`. Defaults to `on`. */
  value?: string;
  className?: string;
  style?: CSSProperties;
  size?: RadioLabelSize;
  checked?: boolean;
  state?: RadioLabelVisualState;
  label?: string;
  caption?: string;
  showCaption?: boolean;
  disabled?: boolean;
  onCheckedChange?: (checked: boolean) => void;
}
