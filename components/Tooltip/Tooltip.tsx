import React, { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState } from 'react';

import { border, colors, radius, shadows, spacing, typography } from '../../style-tokens';
import { useTopLayer } from '../shared/use-top-layer';
import { isFocusVisible } from '../shared/focus-visible';

import type { TooltipPlacement, TooltipProps, TooltipSize, TooltipTriggerProps } from './Tooltip.types';

type TypographyToken = {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
};

type SizeConfig = {
  paddingX: number;
  paddingY: number;
  radiusValue: number;
  textTypography: TypographyToken;
  headlineTypography?: TypographyToken;
  descriptionTypography?: TypographyToken;
};

const SIZE_CONFIG: Record<TooltipSize, SizeConfig> = {
  sm: {
    paddingX: spacing.scale['8'],
    paddingY: spacing.scale['4'],
    radiusValue: radius.scale.sm,
    textTypography: typography.scale.captionM.regular,
  },
  md: {
    paddingX: spacing.scale['12'],
    paddingY: spacing.scale['8'],
    radiusValue: radius.scale.sm,
    textTypography: typography.scale.captionM.regular,
  },
  lg: {
    paddingX: spacing.scale['16'],
    paddingY: spacing.scale['12'],
    radiusValue: radius.scale.md,
    textTypography: typography.scale.captionM.regular,
    headlineTypography: typography.scale.captionM.medium,
    descriptionTypography: typography.scale.captionM.regular,
  },
};

const ARROW_WIDTH = spacing.scale['14'];
const ARROW_HEIGHT = spacing.scale['4'];
const ARROW_SIDE_WIDTH = spacing.scale['4'];
const ARROW_SIDE_HEIGHT = spacing.scale['14'];
const ARROW_CONTAINER_SIZE = spacing.scale['6'];
const ARROW_OFFSET = spacing.scale['10'];
const TOOLTIP_MAX_WIDTH = spacing.scale['320'];
const LG_TEXT_MAX_WIDTH = spacing.scale['192'] + spacing.scale['8'];
const TRIGGER_SIZE = spacing.scale['24'];
const TRIGGER_ICON_SIZE = spacing.scale['14'];
// Time to move the pointer across the gap between the trigger and its tooltip.
const TRIGGER_CLOSE_DELAY = 120;
const TRIGGER_TOOLTIP_OFFSET = spacing.scale['24'] + spacing.scale['6'];

// Tooltip surface + text follow the theme together (surface.default and
// text.base.* both flip under [data-theme='dark']), so the body stays
// readable in light (white/dark text) and dark (dark/white text) alike.
const boxBackground = colors.semantic.theme.background.surface.default;
const boxBorderColor = border.color.theme.action.normal;
const textBase = colors.semantic.theme.text.base;
const iconBase = colors.semantic.theme.icon.base;

const LG_SUPPORTED_PLACEMENTS: ReadonlySet<TooltipPlacement> = new Set([
  'bottomLeft',
  'bottomCenter',
  'bottomRight',
  'topLeft',
  'topCenter',
  'topRight',
]);

function toTypographyStyle(token: TypographyToken) {
  return {
    fontFamily: token.fontFamily,
    fontSize: token.fontSize,
    fontWeight: token.fontWeight,
    lineHeight: `${token.lineHeight}px`,
    letterSpacing: `${token.letterSpacing}px`,
  };
}

function normalizePlacement(size: TooltipSize, placement: TooltipPlacement): TooltipPlacement {
  if (size !== 'lg') {
    return placement;
  }

  if (LG_SUPPORTED_PLACEMENTS.has(placement)) {
    return placement;
  }

  return 'topCenter';
}

function resolveArrowAlign(placement: TooltipPlacement): 'flex-start' | 'center' | 'flex-end' {
  if (placement === 'bottomLeft' || placement === 'topLeft') {
    return 'flex-start';
  }

  if (placement === 'bottomRight' || placement === 'topRight') {
    return 'flex-end';
  }

  return 'center';
}

function TooltipArrow({
  direction,
  backgroundColor,
  borderColor,
}: {
  direction: 'up' | 'down' | 'left' | 'right';
  backgroundColor: string;
  borderColor: string;
}) {
  // Arrow paths are intentionally open (no closing Z) so the stroke only
  // draws the two slanted sides; the side that abuts the bubble stays
  // unstroked, letting the arrow + bubble read as one continuous outline.
  // SVG fill still closes the shape implicitly.
  if (direction === 'up') {
    return (
      <svg width={ARROW_WIDTH} height={ARROW_HEIGHT} viewBox={`0 0 ${ARROW_WIDTH} ${ARROW_HEIGHT}`} aria-hidden="true" style={{ display: 'block' }}>
        <path d={`M 0 ${ARROW_HEIGHT} L ${ARROW_WIDTH / 2} 0 L ${ARROW_WIDTH} ${ARROW_HEIGHT}`} strokeWidth={border.width['1']} strokeLinejoin="round" style={{ fill: backgroundColor, stroke: borderColor }} />
      </svg>
    );
  }

  if (direction === 'down') {
    return (
      <svg width={ARROW_WIDTH} height={ARROW_HEIGHT} viewBox={`0 0 ${ARROW_WIDTH} ${ARROW_HEIGHT}`} aria-hidden="true" style={{ display: 'block' }}>
        <path d={`M 0 0 L ${ARROW_WIDTH / 2} ${ARROW_HEIGHT} L ${ARROW_WIDTH} 0`} strokeWidth={border.width['1']} strokeLinejoin="round" style={{ fill: backgroundColor, stroke: borderColor }} />
      </svg>
    );
  }

  if (direction === 'left') {
    return (
      <svg
        width={ARROW_SIDE_WIDTH}
        height={ARROW_SIDE_HEIGHT}
        viewBox={`0 0 ${ARROW_SIDE_WIDTH} ${ARROW_SIDE_HEIGHT}`}
        aria-hidden="true"
        style={{ display: 'block' }}
      >
        <path d={`M ${ARROW_SIDE_WIDTH} 0 L 0 ${ARROW_SIDE_HEIGHT / 2} L ${ARROW_SIDE_WIDTH} ${ARROW_SIDE_HEIGHT}`} strokeWidth={border.width['1']} strokeLinejoin="round" style={{ fill: backgroundColor, stroke: borderColor }} />
      </svg>
    );
  }

  return (
    <svg
      width={ARROW_SIDE_WIDTH}
      height={ARROW_SIDE_HEIGHT}
      viewBox={`0 0 ${ARROW_SIDE_WIDTH} ${ARROW_SIDE_HEIGHT}`}
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <path d={`M 0 0 L ${ARROW_SIDE_WIDTH} ${ARROW_SIDE_HEIGHT / 2} L 0 ${ARROW_SIDE_HEIGHT}`} strokeWidth={border.width['1']} strokeLinejoin="round" style={{ fill: backgroundColor, stroke: borderColor }} />
    </svg>
  );
}

function TooltipBox({
  size,
  text,
  headline,
  description,
}: {
  size: TooltipSize;
  text: string;
  headline: string;
  description: string;
}) {
  const config = SIZE_CONFIG[size];

  if (size === 'lg') {
    return (
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingInline: config.paddingX,
          paddingBlock: config.paddingY,
          borderStyle: 'solid',
          borderWidth: border.width['1'],
          borderColor: boxBorderColor,
          borderRadius: config.radiusValue,
          backgroundColor: boxBackground,
          boxShadow: shadows.tooltip.sm.css,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'grid',
            gap: spacing.scale['4'],
          }}
        >
          {headline ? (
            <p
              style={{
                margin: spacing.scale['0'],
                maxWidth: LG_TEXT_MAX_WIDTH,
                color: textBase.primary,
                whiteSpace: 'normal',
                ...toTypographyStyle(config.headlineTypography ?? typography.scale.captionM.medium),
              }}
            >
              {headline}
            </p>
          ) : null}
          {description ? (
            <p
              style={{
                margin: spacing.scale['0'],
                maxWidth: LG_TEXT_MAX_WIDTH,
                color: textBase.secondary,
                whiteSpace: 'normal',
                ...toTypographyStyle(config.descriptionTypography ?? typography.scale.captionM.regular),
              }}
            >
              {description}
            </p>
          ) : null}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingInline: config.paddingX,
        paddingBlock: config.paddingY,
        borderStyle: 'solid',
        borderWidth: border.width['1'],
        borderColor: boxBorderColor,
        borderRadius: config.radiusValue,
        backgroundColor: boxBackground,
        boxShadow: shadows.tooltip.sm.css,
        boxSizing: 'border-box',
      }}
    >
      <p
        style={{
          margin: spacing.scale['0'],
          color: textBase.primary,
          whiteSpace: 'nowrap',
          ...toTypographyStyle(config.textTypography),
        }}
      >
        {text}
      </p>
    </div>
  );
}

function ArrowWrapper({ placement }: { placement: TooltipPlacement }) {
  const align = resolveArrowAlign(placement);

  // Pull the arrow 1px back into the bubble so the arrow's white fill
  // covers the bubble's 1px border at the connection segment — visually
  // the bubble + arrow then read as one continuous outlined shape rather
  // than a bubble with a triangle hanging off of it.
  const ARROW_OVERLAP = border.width['1'];

  if (placement === 'leftSide' || placement === 'rightSide') {
    const isLeft = placement === 'leftSide';
    return (
      <div
        style={{
          width: ARROW_CONTAINER_SIZE,
          alignSelf: 'stretch',
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: isLeft ? 'flex-end' : 'flex-start',
          marginLeft: isLeft ? 0 : -ARROW_OVERLAP,
          marginRight: isLeft ? -ARROW_OVERLAP : 0,
          position: 'relative',
          zIndex: 1,
        }}
      >
        <TooltipArrow direction={isLeft ? 'left' : 'right'} backgroundColor={boxBackground} borderColor={boxBorderColor} />
      </div>
    );
  }

  const isTop = placement === 'topLeft' || placement === 'topCenter' || placement === 'topRight';

  return (
    <div
      style={{
        height: ARROW_CONTAINER_SIZE,
        width: '100%',
        display: 'inline-flex',
        alignItems: isTop ? 'flex-end' : 'flex-start',
        justifyContent: align,
        paddingLeft: align === 'flex-start' ? ARROW_OFFSET : spacing.scale['0'],
        paddingRight: align === 'flex-end' ? ARROW_OFFSET : spacing.scale['0'],
        marginTop: isTop ? 0 : -ARROW_OVERLAP,
        marginBottom: isTop ? -ARROW_OVERLAP : 0,
        position: 'relative',
        zIndex: 1,
        boxSizing: 'border-box',
      }}
    >
      <TooltipArrow direction={isTop ? 'up' : 'down'} backgroundColor={boxBackground} borderColor={boxBorderColor} />
    </div>
  );
}

export const Tooltip = /* @__PURE__ */ forwardRef<HTMLDivElement, TooltipProps>(function Tooltip({
  size = 'sm',
  placement = 'bottomCenter',
  text = '',
  headline = '',
  description = '',
  className,
  style,
  ...rest
}, ref) {
  const resolvedPlacement = normalizePlacement(size, placement);
  const isSidePlacement = resolvedPlacement === 'leftSide' || resolvedPlacement === 'rightSide';
  const isTopPlacement = resolvedPlacement === 'topLeft' || resolvedPlacement === 'topCenter' || resolvedPlacement === 'topRight';

  const box = <TooltipBox size={size} text={text} headline={headline} description={description} />;
  const arrow = <ArrowWrapper placement={resolvedPlacement} />;

  return (
    <div
      {...rest}
      ref={ref}
      role="tooltip"
      className={className}
      style={{
        display: 'inline-flex',
        maxWidth: TOOLTIP_MAX_WIDTH,
        alignItems: 'stretch',
        flexDirection: isSidePlacement ? 'row' : 'column',
        ...(isTopPlacement && !isSidePlacement ? { isolation: 'isolate' } : {}),
        ...style,
      }}
    >
      {isSidePlacement ? (resolvedPlacement === 'leftSide' ? <>{arrow}{box}</> : <>{box}{arrow}</>) : isTopPlacement ? <>{arrow}{box}</> : <>{box}{arrow}</>}
    </div>
  );
});

export const TooltipTrigger = /* @__PURE__ */ forwardRef<HTMLButtonElement, TooltipTriggerProps>(function TooltipTrigger({
  active,
  defaultActive = false,
  disabled = false,
  onActiveChange,
  showTooltipOnActive = true,
  tooltipProps,
  tooltipStyle,
  onClick,
  onMouseEnter,
  onMouseLeave,
  onFocus,
  onBlur,
  className,
  style,
  ...rest
}, ref) {
  const isControlled = active !== undefined;
  const [internalActive, setInternalActive] = useState(defaultActive);
  const resolvedActive = isControlled ? Boolean(active) : internalActive;

  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const tooltipRef = useRef<HTMLDivElement>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useImperativeHandle(ref, () => triggerRef.current as HTMLButtonElement, []);
  useEffect(() => () => clearTimeout(closeTimerRef.current), []);

  const tooltipId = useId();
  // Hover and keyboard focus show the tooltip; a click keeps it open. When `active` is passed,
  // the parent alone decides.
  const hinted = !isControlled && !disabled && (hovered || focused);
  const visibleTooltip = showTooltipOnActive && (resolvedActive || hinted);

  // `tooltipStyle` may hold a position of its own, which counts from the trigger.
  useTopLayer(visibleTooltip && !tooltipStyle, triggerRef, tooltipRef, (anchor, size) => ({
    top: anchor.bottom - TRIGGER_TOOLTIP_OFFSET - size.height,
    left: anchor.left + (anchor.width - size.width) / 2,
  }));

  const hideHint = () => {
    clearTimeout(closeTimerRef.current);
    setHovered(false);
    setFocused(false);
  };

  const resolvedTooltipProps: TooltipProps = {
    size: 'sm',
    placement: 'bottomCenter',
    ...tooltipProps,
  };

  const handleToggle = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (disabled) {
      event.preventDefault();
      return;
    }

    const next = !resolvedActive;

    if (!isControlled) {
      setInternalActive(next);
    }

    // The second click closes the tooltip even though the pointer is still on the trigger.
    if (!next) {
      hideHint();
    }

    onActiveChange?.(next);
    onClick?.(event);
  };

  // Esc closes the tooltip wherever the focus is. Subscribes again on every render while the
  // tooltip is open, so it always sees the current state.
  useEffect(() => {
    if (!visibleTooltip || isControlled) {
      return undefined;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') {
        return;
      }

      // `preventDefault` tells an enclosing Modal that this Esc is already used.
      if (triggerRef.current === document.activeElement) {
        event.preventDefault();
      }

      hideHint();

      if (internalActive) {
        setInternalActive(false);
        onActiveChange?.(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown, true);
    return () => document.removeEventListener('keydown', handleKeyDown, true);
  });

  // The icon has no text, so the tooltip content names the button unless the caller names it.
  // A one-line tooltip that is already the name is not read again as the description.
  const hasOwnName = rest['aria-label'] !== undefined || rest['aria-labelledby'] !== undefined;
  const isLarge = resolvedTooltipProps.size === 'lg';
  const fallbackName = isLarge ? resolvedTooltipProps.headline : resolvedTooltipProps.text;

  const iconBackgroundColor = resolvedActive ? iconBase.staticDark : iconBase.staticDarkQuaternary;

  return (
    <button
      aria-label={hasOwnName ? undefined : fallbackName}
      {...rest}
      ref={triggerRef}
      type="button"
      aria-pressed={resolvedActive}
      aria-disabled={disabled || undefined}
      aria-describedby={visibleTooltip && (hasOwnName || isLarge) ? tooltipId : undefined}
      disabled={disabled}
      onClick={handleToggle}
      onMouseEnter={(event) => {
        clearTimeout(closeTimerRef.current);
        setHovered(true);
        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = setTimeout(() => setHovered(false), TRIGGER_CLOSE_DELAY);
        onMouseLeave?.(event);
      }}
      onFocus={(event) => {
        // Pointer focus is left out: the click itself opens and closes the tooltip.
        setFocused(isFocusVisible(event.target));
        onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        onBlur?.(event);
      }}
      className={className}
      style={{
        width: TRIGGER_SIZE,
        height: TRIGGER_SIZE,
        borderStyle: 'solid',
        borderWidth: border.width['0'],
        borderRadius: radius.scale.full,
        backgroundColor: colors.primitive.palette.base.transparent,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        position: 'relative',
        cursor: disabled ? 'not-allowed' : 'pointer',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: TRIGGER_ICON_SIZE,
          height: TRIGGER_ICON_SIZE,
          borderRadius: radius.scale.full,
          backgroundColor: iconBackgroundColor,
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: iconBase.staticWhite,
          ...toTypographyStyle(typography.scale.captionS.medium),
          lineHeight: `${TRIGGER_ICON_SIZE}px`,
          textAlign: 'center',
          userSelect: 'none',
        }}
      >
        i
      </span>

      {visibleTooltip ? (
        <Tooltip
          {...resolvedTooltipProps}
          ref={tooltipRef}
          id={tooltipId}
          style={{
            margin: spacing.scale['0'],
            padding: spacing.scale['0'],
            borderWidth: border.width['0'],
            backgroundColor: 'transparent',
            color: 'inherit',
            overflow: 'visible',
            position: 'absolute',
            left: '50%',
            transform: 'translateX(-50%)',
            bottom: TRIGGER_TOOLTIP_OFFSET,
            ...tooltipStyle,
          }}
        />
      ) : null}
    </button>
  );
});

export default Tooltip;
