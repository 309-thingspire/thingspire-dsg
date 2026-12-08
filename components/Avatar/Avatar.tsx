import React from 'react';

import { border, colors, radius, spacing, typography } from '../../style-tokens';
import { IconUser3Line } from '../icons';

import type { AvatarProps, AvatarSize, AvatarTheme, AvatarToneColor } from './Avatar.types';

type TypographyToken = {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
};

type SizeConfig = {
  containerSize: number;
  iconSize: number;
  badgeSize: number;
  badgeBorderWidth: number;
  typographyToken: TypographyToken;
};

const palette = colors.primitive.palette;
const theme = colors.semantic.theme;
const accentBackground = theme.background.accent;
const accentText = theme.text.accent;
const accentIcon = theme.icon.accent;

const MAX_INITIALS = 2;
const BADGE_BORDER_XS = spacing.primitive['3'] / spacing.scale['2'];

const SIZE_CONFIG: Record<AvatarSize, SizeConfig> = {
  '2xl': {
    containerSize: spacing.scale['64'],
    iconSize: spacing.scale['32'],
    badgeSize: spacing.scale['16'],
    badgeBorderWidth: border.width['2'],
    typographyToken: typography.scale.bodyL.medium,
  },
  xl: {
    containerSize: spacing.scale['56'],
    iconSize: spacing.scale['24'],
    badgeSize: spacing.scale['14'],
    badgeBorderWidth: border.width['2'],
    typographyToken: typography.scale.bodyM.medium,
  },
  lg: {
    containerSize: spacing.scale['48'],
    iconSize: spacing.scale['24'],
    badgeSize: spacing.scale['12'],
    badgeBorderWidth: border.width['2'],
    typographyToken: typography.scale.bodyM.medium,
  },
  md: {
    containerSize: spacing.scale['40'],
    iconSize: spacing.scale['20'],
    badgeSize: spacing.scale['10'],
    badgeBorderWidth: border.width['2'],
    typographyToken: typography.scale.bodyS.medium,
  },
  sm: {
    containerSize: spacing.scale['32'],
    iconSize: spacing.scale['16'],
    badgeSize: spacing.scale['8'],
    badgeBorderWidth: border.width['2'],
    typographyToken: typography.scale.captionL.medium,
  },
  xs: {
    containerSize: spacing.scale['20'],
    iconSize: spacing.scale['12'],
    badgeSize: spacing.primitive['5'],
    badgeBorderWidth: BADGE_BORDER_XS,
    typographyToken: typography.scale.captionM.medium,
  },
};

// Light values match the Figma palette steps (2 / 8 / 11, gray 5a / 9a);
// the semantic accent tokens re-tint them for the dark theme.
const SUBTLE_BACKGROUND_COLOR_MAP: Record<AvatarToneColor, string> = {
  grey: accentBackground.graySubtle,
  blue: accentBackground.blueSubtle,
  green: accentBackground.greenSubtle,
  orange: accentBackground.orangeSubtle,
  red: accentBackground.redSubtle,
  purple: accentBackground.purpleSubtle,
};

const ACCENT_BACKGROUND_COLOR_MAP: Record<AvatarToneColor, string> = {
  grey: accentBackground.grayAccent,
  blue: accentBackground.blueAccent,
  green: accentBackground.greenAccent,
  orange: accentBackground.orangeAccent,
  red: accentBackground.redAccent,
  purple: accentBackground.purpleAccent,
};

const SUBTLE_TEXT_COLOR_MAP: Record<AvatarToneColor, string> = {
  grey: theme.text.base.quaternary,
  blue: accentText.blue,
  green: accentText.green,
  orange: accentText.orange,
  red: accentText.red,
  purple: accentText.purple,
};

const SUBTLE_ICON_COLOR_MAP: Record<AvatarToneColor, string> = {
  grey: theme.icon.base.secondary,
  blue: accentIcon.blue,
  green: accentIcon.green,
  orange: accentIcon.orange,
  red: accentIcon.red,
  purple: accentIcon.purple,
};

function resolveBackgroundColor(tone: AvatarTheme, color: AvatarToneColor): string {
  return tone === 'accent' ? ACCENT_BACKGROUND_COLOR_MAP[color] : SUBTLE_BACKGROUND_COLOR_MAP[color];
}

function resolveTextColor(tone: AvatarTheme, color: AvatarToneColor): string {
  if (tone === 'accent') {
    return theme.text.base.staticWhite;
  }

  return SUBTLE_TEXT_COLOR_MAP[color];
}

function resolveIconColor(tone: AvatarTheme, color: AvatarToneColor): string {
  if (tone === 'accent') {
    return theme.icon.base.staticWhite;
  }

  return SUBTLE_ICON_COLOR_MAP[color];
}

function normalizeInitials(value: string | undefined): string {
  const source = (value ?? '').trim();

  if (!source) {
    return 'B';
  }

  return source.slice(0, MAX_INITIALS).toUpperCase();
}

function resolveAriaLabel(
  type: AvatarProps['type'],
  decorative: boolean,
  ariaLabel: string | undefined,
  initials: string,
): string | undefined {
  if (decorative) {
    return undefined;
  }

  if (ariaLabel && ariaLabel.trim()) {
    return ariaLabel;
  }

  if (type === 'initials') {
    return `Avatar initials ${initials}`;
  }

  if (type === 'icon') {
    return 'Avatar icon';
  }

  if (type === 'empty') {
    return 'Avatar placeholder';
  }

  return 'Avatar';
}

function Badge({
  kind,
  sizeConfig,
}: {
  kind: 'status' | 'notification';
  sizeConfig: SizeConfig;
}) {
  return (
    <span
      aria-hidden="true"
      style={{
        position: 'absolute',
        width: sizeConfig.badgeSize,
        height: sizeConfig.badgeSize,
        borderStyle: 'solid',
        borderWidth: sizeConfig.badgeBorderWidth,
        // The ring takes the surface colour so the dot looks cut out in both themes.
        borderColor: theme.background.surface.default,
        borderRadius: radius.scale.full,
        backgroundColor: kind === 'status' ? accentBackground.greenAccent : accentBackground.redAccent,
        boxSizing: 'border-box',
        right: spacing.scale['0'],
        [kind === 'status' ? 'bottom' : 'top']: spacing.scale['0'],
      }}
    />
  );
}

function IconGlyph({ size, color, children }: { size: number; color: string; children?: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: size,
        lineHeight: 1,
        color,
      }}
    >
      {children ?? <IconUser3Line />}
    </span>
  );
}

function renderMedia(
  type: AvatarProps['type'],
  src: string | undefined,
  decorative: boolean,
  altText: string,
  sizeConfig: SizeConfig,
  imgProps: AvatarProps['imgProps'],
) {
  const sharedStyle: React.CSSProperties = {
    width: sizeConfig.containerSize,
    height: sizeConfig.containerSize,
    display: 'block',
    objectFit: 'cover',
    borderRadius: radius.scale.full,
    pointerEvents: 'none',
  };

  if (type === 'userpic') {
    if (!src) {
      return null;
    }

    return (
      <img
        {...imgProps}
        src={src}
        alt={decorative ? '' : altText}
        aria-hidden={decorative ? 'true' : undefined}
        style={{ ...sharedStyle, ...(imgProps?.style ?? {}) }}
      />
    );
  }

  if (type === 'empty' && src) {
    return (
      <img
        {...imgProps}
        src={src}
        alt={decorative ? '' : altText}
        aria-hidden={decorative ? 'true' : undefined}
        style={{ ...sharedStyle, ...(imgProps?.style ?? {}) }}
      />
    );
  }

  return null;
}

export function Avatar(props: AvatarProps) {
  const {
    type = 'userpic',
    size = 'lg',
    showStatus = true,
    showNotification = true,
    decorative = false,
    ariaLabel,
    imgProps,
    style,
    className,
    ...restProps
  } = props;

  const sizeConfig = SIZE_CONFIG[size];
  const isToned = props.type === 'icon' || props.type === 'initials';
  const color: AvatarToneColor = isToned ? props.color ?? 'grey' : 'grey';
  const tone: AvatarTheme = isToned ? props.theme ?? 'subtle' : 'accent';
  const backgroundColor = resolveBackgroundColor(tone, color);
  const textColor = resolveTextColor(tone, color);
  const iconColor = resolveIconColor(tone, color);
  const initials = normalizeInitials(props.type === 'initials' ? props.initials : undefined);
  const computedAriaLabel = resolveAriaLabel(type, decorative, ariaLabel, initials);
  const mediaAlt = (props.type === undefined || props.type === 'userpic' || props.type === 'empty') && props.alt
    ? props.alt
    : computedAriaLabel ?? 'Avatar';
  const usesMedia = type === 'userpic' || type === 'empty';
  const hasMedia = usesMedia && Boolean(props.src);
  const fallbackMediaBackground = accentBackground.graySubtle;
  const resolvedBackgroundColor = usesMedia
    ? hasMedia
      ? palette.base.transparent
      : fallbackMediaBackground
    : backgroundColor;

  const sharedVisualStyle: React.CSSProperties = {
    width: sizeConfig.containerSize,
    height: sizeConfig.containerSize,
    minWidth: sizeConfig.containerSize,
    minHeight: sizeConfig.containerSize,
    borderRadius: radius.scale.full,
    position: 'relative',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    backgroundColor: resolvedBackgroundColor,
  };

  const media =
    type === 'userpic'
      ? renderMedia(type, props.src, decorative, mediaAlt, sizeConfig, imgProps)
      : type === 'empty'
        ? renderMedia(type, props.src, decorative, mediaAlt, sizeConfig, imgProps)
        : null;

  const content =
    type === 'initials' ? (
      <span
        aria-hidden="true"
        style={{
          color: textColor,
          fontFamily: sizeConfig.typographyToken.fontFamily,
          fontSize: sizeConfig.typographyToken.fontSize,
          fontWeight: sizeConfig.typographyToken.fontWeight,
          lineHeight: `${sizeConfig.typographyToken.lineHeight}px`,
          letterSpacing: `${sizeConfig.typographyToken.letterSpacing}px`,
          textAlign: 'center',
        }}
      >
        {initials}
      </span>
    ) : type === 'icon' ? (
      <IconGlyph size={sizeConfig.iconSize} color={iconColor}>
        {props.type === 'icon' ? props.icon : undefined}
      </IconGlyph>
    ) : usesMedia && !hasMedia ? (
      <IconGlyph size={sizeConfig.iconSize} color={theme.icon.base.secondary} />
    ) : null;

  const containerProps = restProps;
  const hasMediaNode = media !== null;
  const role = decorative || hasMediaNode ? undefined : 'img';
  const ariaLabelValue = decorative || hasMediaNode ? undefined : computedAriaLabel;

  return (
    <div
      {...containerProps}
      className={className}
      role={role}
      aria-label={ariaLabelValue}
      aria-hidden={decorative ? 'true' : undefined}
      style={{
        ...sharedVisualStyle,
        ...(style ?? {}),
      }}
    >
      {media}
      {content}
      {showStatus ? <Badge kind="status" sizeConfig={sizeConfig} /> : null}
      {showNotification ? <Badge kind="notification" sizeConfig={sizeConfig} /> : null}
    </div>
  );
}
