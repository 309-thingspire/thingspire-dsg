import type { HTMLAttributes, ImgHTMLAttributes, ReactNode } from 'react';

export const AVATAR_TYPE_OPTIONS = ['userpic', 'empty', 'initials', 'icon'] as const;
export const AVATAR_SIZE_OPTIONS = ['2xl', 'xl', 'lg', 'md', 'sm', 'xs'] as const;
export const AVATAR_THEME_OPTIONS = ['subtle', 'accent'] as const;
export const AVATAR_TONE_COLOR_OPTIONS = ['grey', 'blue', 'green', 'orange', 'red', 'purple'] as const;

export type AvatarType = (typeof AVATAR_TYPE_OPTIONS)[number];
export type AvatarSize = (typeof AVATAR_SIZE_OPTIONS)[number];
export type AvatarTheme = (typeof AVATAR_THEME_OPTIONS)[number];
export type AvatarToneColor = (typeof AVATAR_TONE_COLOR_OPTIONS)[number];

interface AvatarBaseProps extends Omit<HTMLAttributes<HTMLDivElement>, 'color'> {
  size?: AvatarSize;
  showStatus?: boolean;
  showNotification?: boolean;
  decorative?: boolean;
  ariaLabel?: string;
  imgProps?: Omit<ImgHTMLAttributes<HTMLImageElement>, 'src' | 'alt'>;
}

export interface AvatarUserpicProps extends AvatarBaseProps {
  type?: 'userpic';
  theme?: 'accent';
  color?: 'userpic';
  src?: string;
  alt?: string;
  initials?: never;
  icon?: never;
}

export interface AvatarEmptyProps extends AvatarBaseProps {
  type: 'empty';
  theme?: 'accent';
  color?: 'empty';
  src?: string;
  alt?: string;
  initials?: never;
  icon?: never;
}

export interface AvatarInitialsProps extends AvatarBaseProps {
  type: 'initials';
  theme?: AvatarTheme;
  color?: AvatarToneColor;
  initials?: string;
  src?: never;
  alt?: never;
  icon?: never;
}

export interface AvatarIconProps extends AvatarBaseProps {
  type: 'icon';
  theme?: AvatarTheme;
  color?: AvatarToneColor;
  /** Replaces the default `user-3-line` glyph; sized and coloured by the avatar. */
  icon?: ReactNode;
  src?: never;
  alt?: never;
  initials?: never;
}

export type AvatarProps = AvatarUserpicProps | AvatarEmptyProps | AvatarInitialsProps | AvatarIconProps;
