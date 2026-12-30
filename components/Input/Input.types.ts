import type { CSSProperties, HTMLAttributes, InputHTMLAttributes, ReactNode } from 'react';

export type InputType = 'default' | 'external' | 'button';

export type InputSize = 'md' | 'xs';

export type InputTarget = 'default' | 'destructive';

export type InputVisualState = 'default' | 'hover' | 'focus' | 'filled' | 'disabled';

/** Form attributes that belong to the inner `<input>`, not to the wrapper. */
type NativeInputProps = Pick<
  InputHTMLAttributes<HTMLInputElement>,
  | 'name'
  | 'form'
  | 'autoComplete'
  | 'autoFocus'
  | 'inputMode'
  | 'required'
  | 'readOnly'
  | 'minLength'
  | 'maxLength'
  | 'pattern'
  | 'min'
  | 'max'
  | 'step'
>;

export interface InputProps
  extends Omit<HTMLAttributes<HTMLDivElement>, 'onChange' | keyof NativeInputProps>,
    NativeInputProps {
  id?: string;
  className?: string;
  style?: CSSProperties;
  type?: InputType;
  size?: InputSize;
  target?: InputTarget;
  state?: InputVisualState;
  disabled?: boolean;
  label?: string;
  optionalLabel?: string;
  helperText?: string;
  placeholder?: string;
  value?: string;
  defaultValue?: string;
  externalLabel?: string;
  buttonLabel?: string;
  leadDropdownLabel?: string;
  tailDropdownLabel?: string;
  badgeLabel?: string;
  showLabel?: boolean;
  showHelper?: boolean;
  showFlag?: boolean;
  showLeadDropdown?: boolean;
  showLeadIcon?: boolean;
  showBadge?: boolean;
  showTailIcon?: boolean;
  showTailDropdown?: boolean;
  leadIcon?: ReactNode;
  tailIcon?: ReactNode;
  /** Replaces the visible `label` as the name read by screen readers. */
  inputAriaLabel?: string;
  /** Native `type` of the inner `<input>` (e.g. `password`, `email`). `type` is the Figma variant axis. */
  htmlType?: InputHTMLAttributes<HTMLInputElement>['type'];
  onValueChange?: (value: string) => void;
  onButtonClick?: () => void;
}
