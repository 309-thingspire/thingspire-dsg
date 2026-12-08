import React, { useState } from 'react';

import { border, colors, radius, shadows, spacing, typography } from '../../style-tokens';
import { Badge } from '../Badge/Badge';
import { IconArrowRightLine, IconScan2Line } from '../icons';

import type { LinkButtonProps, LinkButtonSize, LinkButtonTarget, LinkButtonVisualState } from './LinkButton.types';

type InteractionState = LinkButtonVisualState;

type TypographyToken = {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
};

type SizeConfig = {
  gap: number;
  iconSize: number;
  typographyStyle: TypographyToken;
  badgeSize: 'sm' | 'md';
};

const palette = colors.primitive.palette;
const theme = colors.semantic.theme;

const SIZE_CONFIG: Record<LinkButtonSize, SizeConfig> = {
  md: {
    gap: spacing.scale['6'],
    iconSize: spacing.scale['20'],
    typographyStyle: typography.scale.bodyS.medium,
    badgeSize: 'md',
  },
  sm: {
    gap: spacing.scale['4'],
    iconSize: spacing.scale['16'],
    typographyStyle: typography.scale.captionL.medium,
    badgeSize: 'sm',
  },
};

function resolveInteractionState(
  disabled: boolean,
  forceState: LinkButtonVisualState | undefined,
  hovered: boolean,
  focused: boolean,
): InteractionState {
  if (disabled || forceState === 'disabled') {
    return 'disabled';
  }

  if (forceState === 'hover') {
    return 'hover';
  }

  if (forceState === 'focus') {
    return 'focus';
  }

  if (focused) {
    return 'focus';
  }

  if (hovered) {
    return 'hover';
  }

  return 'default';
}

function resolveTextColor(target: LinkButtonTarget, state: InteractionState): string {
  if (target === 'destructive') {
    if (state === 'disabled') {
      return theme.text.status.destructiveTertiary;
    }

    if (state === 'hover') {
      return theme.text.status.destructiveSecondary;
    }

    return theme.text.status.destructive;
  }

  if (state === 'disabled') {
    return theme.text.base.quaternary;
  }

  if (state === 'hover') {
    return theme.text.base.secondary;
  }

  return theme.text.base.primary;
}

function resolveIconColor(target: LinkButtonTarget, state: InteractionState): string {
  if (target === 'destructive') {
    if (state === 'disabled') {
      return theme.icon.status.destructiveTertiary;
    }

    return theme.icon.status.destructiveSecondary;
  }

  if (state === 'disabled') {
    return theme.icon.base.quaternary;
  }

  return theme.icon.base.secondary;
}

export function LinkButton({
  target = 'default',
  size = 'md',
  forceState,
  disabled = false,
  leadIcon,
  tailIcon,
  showLeadIcon = true,
  showTailIcon = true,
  badge,
  showBadge = true,
  badgeLabel = '16',
  inline = true,
  style,
  children = 'Button',
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  onClick,
  href,
  tabIndex,
  ...props
}: LinkButtonProps) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const config = SIZE_CONFIG[size];
  const interactionState = resolveInteractionState(disabled, forceState, hovered, focused);
  const visualDisabled = interactionState === 'disabled';
  const textColor = resolveTextColor(target, interactionState);
  const iconColor = resolveIconColor(target, interactionState);

  const iconSlotStyle = {
    width: config.iconSize,
    height: config.iconSize,
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    fontSize: config.iconSize,
    lineHeight: 1,
    color: iconColor,
  } as const;

  const shouldShowFocusStyle = interactionState === 'focus';
  const isDestructiveBadge = target === 'destructive';
  const shouldRenderBadge = showBadge && (badge !== undefined || badgeLabel !== undefined);

  return (
    <a
      {...props}
      href={visualDisabled ? undefined : href ?? '#'}
      aria-disabled={visualDisabled || undefined}
      tabIndex={visualDisabled ? -1 : tabIndex}
      data-target={target}
      data-size={size}
      data-state={interactionState}
      onClick={(event) => {
        if (visualDisabled) {
          event.preventDefault();
          event.stopPropagation();
          return;
        }

        onClick?.(event);
      }}
      onMouseEnter={(event) => {
        if (!visualDisabled) {
          setHovered(true);
        }

        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        if (!visualDisabled) {
          setHovered(false);
        }

        onMouseLeave?.(event);
      }}
      onFocus={(event) => {
        if (!visualDisabled) {
          setFocused(true);
        }

        onFocus?.(event);
      }}
      onBlur={(event) => {
        if (!visualDisabled) {
          setFocused(false);
        }

        onBlur?.(event);
      }}
      style={{
        display: inline ? 'inline-flex' : 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: config.gap,
        padding: spacing.scale['0'],
        borderStyle: 'solid',
        borderWidth: shouldShowFocusStyle ? border.width['1'] : border.width['0'],
        borderColor: shouldShowFocusStyle ? border.color.theme.action.focus : palette.base.transparent,
        borderRadius: radius.scale.xs,
        backgroundColor: palette.base.transparent,
        color: textColor,
        fontFamily: config.typographyStyle.fontFamily,
        fontSize: config.typographyStyle.fontSize,
        fontWeight: config.typographyStyle.fontWeight,
        lineHeight: `${config.typographyStyle.lineHeight}px`,
        letterSpacing: `${config.typographyStyle.letterSpacing}px`,
        textDecorationLine: 'none',
        textAlign: 'center',
        whiteSpace: 'nowrap',
        cursor: visualDisabled ? 'not-allowed' : 'pointer',
        userSelect: 'none',
        boxShadow: shouldShowFocusStyle ? shadows.focusRing.light.css : 'none',
        outline: 'none',
        overflow: shouldShowFocusStyle ? 'hidden' : 'visible',
        ...style,
      }}
    >
      {showLeadIcon ? (
        <span aria-hidden="true" style={iconSlotStyle}>
          {leadIcon ?? <IconScan2Line />}
        </span>
      ) : null}

      <span>{children}</span>

      {shouldRenderBadge ? (
        badge ? (
          <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>{badge}</span>
        ) : (
          <Badge
            color={isDestructiveBadge ? 'red' : 'gray'}
            size={config.badgeSize}
            shape="rounded"
            stroke={interactionState !== 'disabled'}
            disabled={interactionState === 'disabled'}
            forceState={interactionState === 'disabled' ? 'disabled' : 'default'}
            style={
              isDestructiveBadge && interactionState !== 'disabled'
                ? { borderColor: theme.border.base.destructive }
                : undefined
            }
          >
            {badgeLabel}
          </Badge>
        )
      ) : null}

      {showTailIcon ? (
        <span aria-hidden="true" style={iconSlotStyle}>
          {tailIcon ?? <IconArrowRightLine />}
        </span>
      ) : null}
    </a>
  );
}

export default LinkButton;
