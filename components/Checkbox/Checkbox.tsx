import React, { forwardRef, useState } from 'react';

import { border, colors, radius, shadows, spacing } from '../../style-tokens';

import type { CheckboxProps, CheckboxSize, CheckboxType, CheckboxVisualState } from './Checkbox.types';

/**
 * Check / minus glyphs are inlined from the Figma source
 * (carbonscope-Library v1.0, nodes 1405:51283 / 1405:51284) rather than
 * pulled from IconLibrary. The Figma vectors are stroke-based with very
 * specific viewBox / stroke-width tuned for the 16/20/24px checkbox box
 * — using IconLibrary's fill-based variants would change the line weight.
 */
function CheckGlyph() {
  return (
    <svg
      preserveAspectRatio="none"
      width="100%"
      height="100%"
      overflow="visible"
      viewBox="0 0 9.16211 7.23481"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <path
        d="M0.58987 2.77053L3.50654 6.48481L8.58987 0.484813"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function MinusGlyph() {
  return (
    <svg
      preserveAspectRatio="none"
      width="100%"
      height="100%"
      overflow="visible"
      viewBox="0 0 8 2"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      style={{ display: 'block' }}
    >
      <path d="M0 1H8" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

const palette = colors.primitive.palette;
const textBase = colors.semantic.theme.text.base;
const bgCheckbox = colors.semantic.theme.background.checkbox;
const borderAction = colors.semantic.theme.border.action;

type SizeConfig = {
  boxSize: number;
  iconCheckHeight: number;
  iconMinusHeight: number;
};

const SIZE_CONFIG: Record<CheckboxSize, SizeConfig> = {
  sm: {
    boxSize: spacing.scale['16'],
    iconCheckHeight: spacing.scale['6'],
    iconMinusHeight: spacing.scale['2'],
  },
  md: {
    boxSize: spacing.scale['20'],
    iconCheckHeight: spacing.scale['6'],
    iconMinusHeight: spacing.scale['2'],
  },
};

function resolveVisualState(
  forcedState: CheckboxVisualState | undefined,
  disabled: boolean,
  hovered: boolean,
  focused: boolean,
): CheckboxVisualState {
  if (disabled || forcedState === 'disabled') {
    return 'disabled';
  }

  if (forcedState && forcedState !== 'default') {
    return forcedState;
  }

  if (focused) {
    return 'focus';
  }

  if (hovered) {
    return 'hover';
  }

  return 'default';
}

function resolveChecked(type: CheckboxType, checked: boolean): boolean {
  if (type === 'indeterminate') {
    return false;
  }

  return checked;
}

function resolveIcon(type: CheckboxType, checked: boolean): 'check' | 'minus' | null {
  if (type === 'indeterminate') {
    return 'minus';
  }

  return checked ? 'check' : null;
}

export const Checkbox = /* @__PURE__ */ forwardRef<HTMLButtonElement, CheckboxProps>(function Checkbox({
  id,
  name,
  value,
  className,
  style,
  size = 'sm',
  type = 'default',
  checked = false,
  state,
  disabled = false,
  onCheckedChange,
  onClick,
  ariaLabel,
}, ref) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const controlledChecked = resolveChecked(type, checked);
  const visualState = resolveVisualState(state, disabled, hovered, focused);
  const isDisabled = visualState === 'disabled';
  const icon = resolveIcon(type, controlledChecked);

  const config = SIZE_CONFIG[size];

  const backgroundColor = (() => {
    if (isDisabled) {
      return bgCheckbox.disabled;
    }

    if (icon) {
      return bgCheckbox.checked;
    }

    return bgCheckbox.default;
  })();

  const borderColor = (() => {
    if (isDisabled) {
      return palette.base.transparent;
    }

    if (icon) {
      return palette.base.transparent;
    }

    if (visualState === 'hover') {
      return borderAction.hover;
    }

    return borderAction.normal;
  })();

  const boxShadow = (() => {
    if (isDisabled) {
      return 'none';
    }

    if (visualState === 'focus') {
      return shadows.focusRing.light.css;
    }

    return 'none';
  })();

  const handleToggle = () => {
    if (isDisabled) {
      return;
    }

    if (type === 'indeterminate') {
      onCheckedChange?.(false);
      onClick?.();
      return;
    }

    onCheckedChange?.(!controlledChecked);
    onClick?.();
  };

  // A `<button>` never sends a value with its form, so a checked box with a `name` adds a hidden field.
  // Like the native checkbox, nothing is sent while it is unchecked or disabled.
  const sendsValue = Boolean(name) && controlledChecked && !isDisabled;

  return (
    <>
      <button
        ref={ref}
        id={id}
        name={name}
        value={value}
        type="button"
        role="checkbox"
        aria-checked={type === 'indeterminate' ? 'mixed' : controlledChecked}
        aria-label={ariaLabel}
        disabled={isDisabled}
        onClick={handleToggle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={className}
        style={{
          width: config.boxSize,
          height: config.boxSize,
          display: 'grid',
          placeItems: 'center',
          padding: spacing.scale['0'],
          margin: spacing.scale['0'],
          borderStyle: 'solid',
          borderWidth: icon || isDisabled ? border.width['0'] : border.width['1'],
          borderColor,
          borderRadius: radius.scale.xs,
          backgroundColor,
          boxShadow,
          cursor: isDisabled ? 'not-allowed' : 'pointer',
          boxSizing: 'border-box',
          ...style,
        }}
      >
        {icon ? (
          <span
            aria-hidden="true"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              width: spacing.scale['8'],
              height: icon === 'check' ? config.iconCheckHeight : config.iconMinusHeight,
              // Ink mark on the lime checked fill; white on the gray disabled fill.
              color: isDisabled ? textBase.staticWhite : colors.semantic.theme.text.button.primary,
              overflow: 'visible',
            }}
          >
            {icon === 'check' ? <CheckGlyph /> : <MinusGlyph />}
          </span>
        ) : null}
      </button>

      {sendsValue ? <input type="hidden" name={name} value={value ?? 'on'} /> : null}
    </>
  );
});
