import type { ButtonHTMLAttributes, ReactNode } from 'react';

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
}
