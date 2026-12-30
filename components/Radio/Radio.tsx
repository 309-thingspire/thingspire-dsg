import React, { forwardRef, useState } from 'react';

import { border, colors, radius, shadows, spacing } from '../../style-tokens';
import { isFocusVisible } from '../shared/focus-visible';

import type { RadioProps, RadioSize, RadioVisualState } from './Radio.types';

const bgCheckbox = colors.semantic.theme.background.checkbox;
const borderAction = colors.semantic.theme.border.action;
const borderSelect = colors.semantic.theme.border.select;

type SizeConfig = {
  controlSize: number;
  dotSize: number;
};

const SIZE_CONFIG: Record<RadioSize, SizeConfig> = {
  sm: {
    controlSize: spacing.scale['16'],
    dotSize: spacing.scale['8'],
  },
  md: {
    controlSize: spacing.scale['20'],
    dotSize: spacing.scale['10'],
  },
};

function resolveVisualState(
  forcedState: RadioVisualState | undefined,
  disabled: boolean,
  hovered: boolean,
  focused: boolean,
): RadioVisualState {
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

export const Radio = /* @__PURE__ */ forwardRef<HTMLButtonElement, RadioProps>(function Radio({
  id,
  name,
  value,
  className,
  style,
  size = 'sm',
  checked = false,
  state,
  disabled = false,
  onCheckedChange,
  onClick,
  ariaLabel,
  ariaDescribedBy,
}, ref) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const config = SIZE_CONFIG[size];
  const visualState = resolveVisualState(state, disabled, hovered, focused);
  const isDisabled = visualState === 'disabled';

  // Checked (enabled) radios are filled like a checked checkbox — the
  // t-background-checkbox-checked fill with a t-text-button-primary dot —
  // so radio, checkbox and the primary button share one selected color.
  const filled = checked && !isDisabled;

  const backgroundColor = (() => {
    if (isDisabled && !checked) {
      return bgCheckbox.disabled;
    }

    if (filled) {
      return bgCheckbox.checked;
    }

    return bgCheckbox.default;
  })();

  const borderWidth = (() => {
    if ((isDisabled && !checked) || filled) {
      return border.width['0'];
    }

    if (checked) {
      return border.width['2'];
    }

    return border.width['1'];
  })();

  const borderColor = (() => {
    if (isDisabled && checked) {
      return borderAction.disabled;
    }

    if (checked) {
      return borderSelect.primary;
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

  const handleSelect = () => {
    if (isDisabled) {
      return;
    }

    if (!checked) {
      onCheckedChange?.(true);
    }

    onClick?.();
  };

  // A `<button>` never sends a value with its form, so a selected radio with a `name` adds a hidden field.
  // Like the native radio, nothing is sent while it is unselected or disabled.
  const sendsValue = Boolean(name) && checked && !isDisabled;

  return (
    <>
      <button
        ref={ref}
        id={id}
        name={name}
        value={value}
        type="button"
        role="radio"
        aria-checked={checked}
        aria-label={ariaLabel}
        aria-describedby={ariaDescribedBy}
        disabled={isDisabled}
        onClick={handleSelect}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={(event) => setFocused(isFocusVisible(event.target))}
        onBlur={() => setFocused(false)}
        className={className}
        style={{
          width: config.controlSize,
          height: config.controlSize,
          display: 'grid',
          placeItems: 'center',
          padding: spacing.scale['0'],
          margin: spacing.scale['0'],
          borderStyle: 'solid',
          borderWidth,
          borderColor,
          borderRadius: radius.scale.full,
          backgroundColor,
          boxShadow,
          cursor: isDisabled ? 'not-allowed' : 'pointer',
          boxSizing: 'border-box',
          ...style,
        }}
      >
        {checked ? (
          <span
            aria-hidden="true"
            style={{
              width: config.dotSize,
              height: config.dotSize,
              borderRadius: radius.scale.full,
              backgroundColor: isDisabled ? bgCheckbox.disabled : colors.semantic.theme.text.button.primary,
              display: 'block',
            }}
          />
        ) : null}
      </button>

      {sendsValue ? <input type="hidden" name={name} value={value ?? 'on'} /> : null}
    </>
  );
});
