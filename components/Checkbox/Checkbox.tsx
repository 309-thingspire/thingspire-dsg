import React, { forwardRef, useState } from 'react';

import { border, colors, radius, shadows, spacing } from '../../style-tokens';
import { isFocusVisible } from '../shared/focus-visible';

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

function resolveIcon(type: CheckboxType, checked: boolean): CheckboxIcon {
  if (type === 'indeterminate') {
    return 'minus';
  }

  return checked ? 'check' : null;
}

type CheckboxIcon = 'check' | 'minus' | null;

function getBoxStyle(size: CheckboxSize, icon: CheckboxIcon, visualState: CheckboxVisualState): React.CSSProperties {
  const { boxSize } = SIZE_CONFIG[size];
  const isDisabled = visualState === 'disabled';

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

  return {
    width: boxSize,
    height: boxSize,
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
  };
}

function BoxIcon({ size, icon, disabled }: { size: CheckboxSize; icon: CheckboxIcon; disabled: boolean }) {
  if (!icon) {
    return null;
  }

  const config = SIZE_CONFIG[size];

  return (
    <span
      aria-hidden="true"
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: spacing.scale['8'],
        height: icon === 'check' ? config.iconCheckHeight : config.iconMinusHeight,
        // Ink mark on the lime checked fill; white on the gray disabled fill.
        color: disabled ? textBase.staticWhite : colors.semantic.theme.text.button.primary,
        overflow: 'visible',
      }}
    >
      {icon === 'check' ? <CheckGlyph /> : <MinusGlyph />}
    </span>
  );
}

/** Only the drawing of a checkbox, for a row that is itself the control, like an option of a menu. */
export function CheckboxMark({
  size = 'sm',
  checked = false,
  state = 'default',
}: Pick<CheckboxProps, 'size' | 'checked' | 'state'>) {
  const icon = resolveIcon('default', checked);

  return (
    <span aria-hidden="true" style={{ ...getBoxStyle(size, icon, state), cursor: 'inherit' }}>
      <BoxIcon size={size} icon={icon} disabled={state === 'disabled'} />
    </span>
  );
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
  ariaDescribedBy,
}, ref) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);

  const controlledChecked = resolveChecked(type, checked);
  const visualState = resolveVisualState(state, disabled, hovered, focused);
  const isDisabled = visualState === 'disabled';
  const icon = resolveIcon(type, controlledChecked);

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
        aria-describedby={ariaDescribedBy}
        disabled={isDisabled}
        onClick={handleToggle}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={(event) => setFocused(isFocusVisible(event.target))}
        onBlur={() => setFocused(false)}
        className={className}
        style={{ ...getBoxStyle(size, icon, visualState), ...style }}
      >
        <BoxIcon size={size} icon={icon} disabled={isDisabled} />
      </button>

      {sendsValue ? <input type="hidden" name={name} value={value ?? 'on'} /> : null}
    </>
  );
});
