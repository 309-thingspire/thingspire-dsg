import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from 'react';

export const CHIP_TYPE_OPTIONS = ['default', 'fileIcon', 'avatar'] as const;
export const CHIP_SIZE_OPTIONS = ['lg', 'md', 'sm'] as const;
export const CHIP_SHAPE_OPTIONS = ['rounded', 'pill'] as const;
export const CHIP_VISUAL_STATE_OPTIONS = ['normal', 'hover', 'focused', 'disabled'] as const;

export type ChipType = (typeof CHIP_TYPE_OPTIONS)[number];
export type ChipSize = (typeof CHIP_SIZE_OPTIONS)[number];
export type ChipShape = (typeof CHIP_SHAPE_OPTIONS)[number];
export type ChipVisualState = (typeof CHIP_VISUAL_STATE_OPTIONS)[number];

export interface ChipProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'color' | 'type'> {
  type?: ChipType;
  size?: ChipSize;
  shape?: ChipShape;
  selected?: boolean;
  forceState?: ChipVisualState;
  avatarInitial?: string;
  htmlType?: ButtonHTMLAttributes<HTMLButtonElement>['type'];
  leadingIcon?: ReactNode;
  trailingIcon?: ReactNode;
  /** `false` hides the lead visual (the filter / file icon or avatar circle) for a text-only chip. */
  showLeadingIcon?: boolean;
  /**
   * Gives the close mark its own button beside the label, shown whether or not the chip is selected.
   * Use it when pressing the label does something else (e.g. opens an editor) and the mark removes the chip.
   * The chip then renders as a `<span>` holding two buttons; `className` and `style` go on that span.
   */
  onDismiss?: MouseEventHandler<HTMLButtonElement>;
  /** Accessible name of the dismiss button. Defaults to `'Remove'`. */
  dismissAriaLabel?: string;
}
