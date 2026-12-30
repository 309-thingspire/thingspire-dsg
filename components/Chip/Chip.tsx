import React, { forwardRef, useState } from 'react';

import { border, colors, radius, shadows, spacing, typography } from '../../style-tokens';
import { isFocusVisible } from '../shared/focus-visible';
import { IconCloseLine, IconFileTextFill, IconFilter3Line } from '../icons';

import type { ChipProps, ChipShape, ChipSize, ChipType, ChipVisualState } from './Chip.types';

type InteractionState = ChipVisualState;

type TypographyToken = {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
};

type SizeConfig = {
  minHeight: number;
  gap: number;
  paddingX: number;
  paddingY: number;
  iconSize: number;
  roundedRadius: number;
  labelTypography: TypographyToken;
};

const palette = colors.primitive.palette;
const theme = colors.semantic.theme;

const SIZE_CONFIG: Record<ChipSize, SizeConfig> = {
  lg: {
    minHeight: spacing.scale['36'],
    gap: spacing.scale['4'],
    paddingX: spacing.scale['12'],
    paddingY: spacing.scale['8'],
    iconSize: spacing.scale['20'],
    roundedRadius: radius.scale.xl,
    labelTypography: typography.scale.captionL.medium,
  },
  md: {
    minHeight: spacing.scale['32'],
    gap: spacing.scale['4'],
    paddingX: spacing.scale['10'],
    paddingY: spacing.scale['6'],
    iconSize: spacing.scale['16'],
    roundedRadius: radius.scale.lg,
    labelTypography: typography.scale.captionL.medium,
  },
  sm: {
    minHeight: spacing.scale['24'],
    gap: spacing.scale['2'],
    paddingX: spacing.scale['8'],
    paddingY: spacing.scale['4'],
    iconSize: spacing.scale['16'],
    roundedRadius: radius.scale.md,
    labelTypography: typography.scale.captionM.medium,
  },
};

function resolveInteractionState(
  disabled: boolean,
  forceState: ChipVisualState | undefined,
  hovered: boolean,
  focused: boolean,
): InteractionState {
  if (disabled || forceState === 'disabled') {
    return 'disabled';
  }

  if (forceState === 'focused') {
    return 'focused';
  }

  if (forceState === 'hover') {
    return 'hover';
  }

  if (forceState === 'normal') {
    return 'normal';
  }

  if (focused) {
    return 'focused';
  }

  if (hovered) {
    return 'hover';
  }

  return 'normal';
}

function resolveBackgroundColor(state: InteractionState): string {
  if (state === 'disabled') {
    return theme.background.chip.primaryDisabled;
  }

  if (state === 'hover') {
    return theme.background.chip.primaryHover;
  }

  return theme.background.chip.primary;
}

// Selected / focused were the purple brand in the March Figma; they follow the
// lime brand now, like Calendar's selection and SelectInput's focus border.
function resolveBorderColor(state: InteractionState, selected: boolean): string {
  if (state === 'focused') {
    return theme.border.action.focusLight;
  }

  if (state === 'disabled') {
    return theme.border.action.disabled;
  }

  if (selected) {
    return theme.border.select.secondary;
  }

  if (state === 'hover') {
    return theme.border.action.hover;
  }

  return theme.border.action.normal;
}

function resolveTextColor(state: InteractionState, selected: boolean): string {
  if (state === 'disabled') {
    return theme.text.base.quaternary;
  }

  if (selected) {
    return theme.text.brand;
  }

  return theme.text.base.primary;
}

// No resting elevation: flat controls dropped elevation.xs library-wide.
function resolveContainerShadow(state: InteractionState): string {
  return state === 'focused' ? shadows.focusRing.light.css : 'none';
}

function resolveLeadIconColor(type: ChipType, state: InteractionState, selected: boolean): string {
  if (state === 'disabled') {
    return theme.icon.base.quaternary;
  }

  if (type === 'fileIcon') {
    return theme.icon.status.info;
  }

  if (selected) {
    return theme.text.brand;
  }

  return theme.icon.base.secondary;
}

// Figma used a translucent brand (purple 5a). A fixed translucent lime is
// nearly invisible on the dark surface, so fade the theme-aware brand text
// colour instead; it reads as a softer label colour in both themes.
const CLOSE_ICON_OPACITY = 0.5;

function resolveCloseIcon(state: InteractionState): { color: string; opacity: number } {
  if (state === 'disabled') {
    return { color: theme.icon.base.quaternary, opacity: 1 };
  }

  return { color: theme.text.brand, opacity: CLOSE_ICON_OPACITY };
}

function resolveBorderRadius(shape: ChipShape, roundedRadius: number): number {
  if (shape === 'pill') {
    return radius.scale.full;
  }

  return roundedRadius;
}

function IconSlot({
  size,
  color,
  opacity,
  children,
}: {
  size: number;
  color?: string;
  opacity?: number;
  children: React.ReactNode;
}) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        fontSize: size,
        lineHeight: 1,
        color,
        opacity,
      }}
    >
      {children}
    </span>
  );
}

function AvatarIcon({ size, initial }: { size: number; initial: string }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        borderRadius: radius.scale.full,
        backgroundColor: theme.background.accent.greenAccent,
        color: theme.text.base.staticWhite,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        fontFamily: typography.scale.captionM.medium.fontFamily,
        fontSize: typography.scale.captionM.medium.fontSize,
        fontWeight: typography.scale.captionM.medium.fontWeight,
        lineHeight: `${typography.scale.captionM.medium.lineHeight}px`,
        letterSpacing: `${typography.scale.captionM.medium.letterSpacing}px`,
      }}
    >
      {initial}
    </span>
  );
}

function renderLeadVisual(
  type: ChipType,
  state: InteractionState,
  selected: boolean,
  sizeConfig: SizeConfig,
  avatarInitial: string,
): React.ReactNode {
  const iconColor = resolveLeadIconColor(type, state, selected);

  if (type === 'avatar') {
    return <AvatarIcon size={sizeConfig.iconSize} initial={avatarInitial} />;
  }

  if (type === 'fileIcon') {
    return (
      <IconSlot size={sizeConfig.iconSize} color={iconColor}>
        <IconFileTextFill />
      </IconSlot>
    );
  }

  return (
    <IconSlot size={sizeConfig.iconSize} color={iconColor}>
      <IconFilter3Line />
    </IconSlot>
  );
}

function renderCloseVisual(state: InteractionState, sizeConfig: SizeConfig): React.ReactNode {
  const { color, opacity } = resolveCloseIcon(state);

  return (
    <IconSlot size={sizeConfig.iconSize} color={color} opacity={opacity}>
      <IconCloseLine />
    </IconSlot>
  );
}

// A dismissible chip's mark sits on an unselected chip as often as a selected one; the selected
// colour (brand at half opacity) only reads well next to the brand label, so unselected chips use
// the secondary icon colour.
function resolveDismissIcon(state: InteractionState, selected: boolean): { color: string; opacity: number } {
  if (selected || state === 'disabled') {
    return resolveCloseIcon(state);
  }

  return { color: theme.icon.base.secondary, opacity: 1 };
}

export const Chip = /* @__PURE__ */ forwardRef<HTMLButtonElement, ChipProps>(function Chip({
  type = 'default',
  size = 'md',
  shape = 'rounded',
  selected = false,
  forceState,
  disabled = false,
  htmlType = 'button',
  avatarInitial = 'B',
  leadingIcon,
  trailingIcon,
  showLeadingIcon = Boolean(leadingIcon) || type !== 'default',
  onDismiss,
  dismissAriaLabel = 'Remove',
  className,
  style,
  children,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  ...props
}, ref) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissHovered, setDismissHovered] = useState(false);
  const [dismissFocused, setDismissFocused] = useState(false);

  const sizeConfig = SIZE_CONFIG[size];
  const dismissible = onDismiss !== undefined;
  // Hovering or focusing either button of a dismissible chip lights the whole chip.
  const interactionState = resolveInteractionState(
    disabled,
    forceState,
    hovered || dismissHovered,
    focused || dismissFocused,
  );
  const visualDisabled = interactionState === 'disabled';
  const normalizedInitial = (avatarInitial.trim() || 'B').charAt(0).toUpperCase();
  const textColor = resolveTextColor(interactionState, selected);
  const leadVisual = showLeadingIcon
    ? leadingIcon ?? renderLeadVisual(type, interactionState, selected, sizeConfig, normalizedInitial)
    : null;
  const closeVisual =
    selected && !dismissible ? trailingIcon ?? renderCloseVisual(interactionState, sizeConfig) : null;

  const surfaceStyle: React.CSSProperties = {
    borderStyle: 'solid',
    borderWidth: border.width['1'],
    borderColor: resolveBorderColor(interactionState, selected),
    borderRadius: resolveBorderRadius(shape, sizeConfig.roundedRadius),
    backgroundColor: resolveBackgroundColor(interactionState),
    color: textColor,
    boxShadow: resolveContainerShadow(interactionState),
    fontFamily: sizeConfig.labelTypography.fontFamily,
    fontSize: sizeConfig.labelTypography.fontSize,
    fontWeight: sizeConfig.labelTypography.fontWeight,
    lineHeight: `${sizeConfig.labelTypography.lineHeight}px`,
    letterSpacing: `${sizeConfig.labelTypography.letterSpacing}px`,
    whiteSpace: 'nowrap',
    userSelect: 'none',
    overflow: 'clip',
    outline: 'none',
  };

  const label = (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingInline: spacing.scale['4'],
        paddingBlock: spacing.scale['0'],
      }}
    >
      {children}
    </span>
  );

  const mainHandlers = {
    onMouseEnter: (event: React.MouseEvent<HTMLButtonElement>) => {
      if (!visualDisabled) {
        setHovered(true);
      }
      onMouseEnter?.(event);
    },
    onMouseLeave: (event: React.MouseEvent<HTMLButtonElement>) => {
      if (!visualDisabled) {
        setHovered(false);
      }
      onMouseLeave?.(event);
    },
    onFocus: (event: React.FocusEvent<HTMLButtonElement>) => {
      if (!visualDisabled) {
        setFocused(isFocusVisible(event.target));
      }
      onFocus?.(event);
    },
    onBlur: (event: React.FocusEvent<HTMLButtonElement>) => {
      if (!visualDisabled) {
        setFocused(false);
      }
      onBlur?.(event);
    },
  };

  if (!dismissible) {
    return (
      <button
        ref={ref}
        type={htmlType}
        aria-pressed={selected || undefined}
        disabled={visualDisabled}
        className={className}
        data-chip-type={type}
        data-chip-size={size}
        data-chip-shape={shape}
        data-chip-state={interactionState}
        data-chip-selected={selected || undefined}
        {...mainHandlers}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 'fit-content',
          minHeight: sizeConfig.minHeight,
          gap: sizeConfig.gap,
          paddingInline: sizeConfig.paddingX,
          paddingBlock: sizeConfig.paddingY,
          ...surfaceStyle,
          cursor: visualDisabled ? 'not-allowed' : 'pointer',
          ...style,
        }}
        {...props}
      >
        {leadVisual}

        {label}

        {closeVisual}
      </button>
    );
  }

  const dismissIcon = resolveDismissIcon(interactionState, selected);

  // Two sibling buttons inside one bordered surface: a button cannot hold another button.
  // The spacing matches the single-button chip: paddingX · lead · gap · label · gap · mark · paddingX.
  return (
    <span
      className={className}
      data-chip-type={type}
      data-chip-size={size}
      data-chip-shape={shape}
      data-chip-state={interactionState}
      data-chip-selected={selected || undefined}
      data-chip-dismissible="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        width: 'fit-content',
        minHeight: sizeConfig.minHeight,
        boxSizing: 'border-box',
        gap: sizeConfig.gap,
        paddingInlineEnd: sizeConfig.paddingX,
        ...surfaceStyle,
        cursor: visualDisabled ? 'not-allowed' : undefined,
        ...style,
      }}
    >
      <button
        ref={ref}
        type={htmlType}
        aria-pressed={selected || undefined}
        disabled={visualDisabled}
        {...mainHandlers}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          alignSelf: 'stretch',
          gap: sizeConfig.gap,
          margin: spacing.scale['0'],
          paddingInlineStart: sizeConfig.paddingX,
          paddingInlineEnd: spacing.scale['0'],
          paddingBlock: sizeConfig.paddingY,
          borderStyle: 'none',
          borderRadius: 'inherit',
          backgroundColor: palette.base.transparent,
          color: 'inherit',
          font: 'inherit',
          letterSpacing: 'inherit',
          cursor: visualDisabled ? 'not-allowed' : 'pointer',
          outline: 'none',
        }}
        {...props}
      >
        {leadVisual}

        {label}
      </button>

      <button
        type="button"
        aria-label={dismissAriaLabel}
        disabled={visualDisabled}
        onClick={onDismiss}
        onMouseEnter={() => {
          if (!visualDisabled) {
            setDismissHovered(true);
          }
        }}
        onMouseLeave={() => {
          if (!visualDisabled) {
            setDismissHovered(false);
          }
        }}
        onFocus={(event) => {
          if (!visualDisabled) {
            setDismissFocused(isFocusVisible(event.target));
          }
        }}
        onBlur={() => {
          if (!visualDisabled) {
            setDismissFocused(false);
          }
        }}
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
          margin: spacing.scale['0'],
          padding: spacing.scale['0'],
          borderStyle: 'none',
          borderRadius: radius.scale.full,
          backgroundColor: palette.base.transparent,
          color: 'inherit',
          cursor: visualDisabled ? 'not-allowed' : 'pointer',
          outline: 'none',
        }}
      >
        {trailingIcon ?? (
          <IconSlot
            size={sizeConfig.iconSize}
            color={dismissIcon.color}
            opacity={dismissHovered && !visualDisabled ? 1 : dismissIcon.opacity}
          >
            <IconCloseLine />
          </IconSlot>
        )}
      </button>
    </span>
  );
});

export default Chip;
