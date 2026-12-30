import React, { forwardRef, useId, useState } from 'react';

import { border, colors, radius, shadows, spacing, typography } from '../../style-tokens';
import { IconArrowDownSLine, IconEarthLine, IconInformationLine } from '../icons';
import { FlagBaseSvg, FlagGroupSvg, FlagOverlaySvg } from './Input.assets';

import type { InputProps, InputSize, InputTarget, InputVisualState } from './Input.types';

const palette = colors.primitive.palette;
const textBase = colors.semantic.theme.text.base;
const textStatus = colors.semantic.theme.text.status;
const borderAction = colors.semantic.theme.border.action;
const borderSelect = colors.semantic.theme.border.select;
const bgInput = colors.semantic.theme.background.input;
const bgSurface = colors.semantic.theme.background.surface;

type TypographyToken = {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
};

type SizeStyle = {
  fieldPaddingX: number;
  fieldPaddingY: number;
  fieldRadius: number;
  inputContentGap: number;
  externalGap: number;
  buttonPaddingX: number;
  buttonPaddingY: number;
  buttonGap: number;
};

const SIZE_STYLES: Record<InputSize, SizeStyle> = {
  md: {
    fieldPaddingX: spacing.scale['12'],
    fieldPaddingY: spacing.scale['10'],
    fieldRadius: radius.scale.xl,
    inputContentGap: spacing.scale['4'],
    externalGap: spacing.scale['4'],
    buttonPaddingX: spacing.scale['10'],
    buttonPaddingY: spacing.scale['10'],
    buttonGap: spacing.scale['2'],
  },
  xs: {
    fieldPaddingX: spacing.scale['8'],
    fieldPaddingY: spacing.scale['6'],
    fieldRadius: radius.scale.lg,
    inputContentGap: spacing.scale['2'],
    externalGap: spacing.scale['2'],
    buttonPaddingX: spacing.scale['8'],
    buttonPaddingY: spacing.scale['6'],
    buttonGap: spacing.scale['0'],
  },
};

function toTypographyStyle(token: TypographyToken) {
  return {
    fontFamily: token.fontFamily,
    fontSize: token.fontSize,
    fontWeight: token.fontWeight,
    lineHeight: `${token.lineHeight}px`,
    letterSpacing: `${token.letterSpacing}px`,
  };
}

function resolveVisualState(
  forcedState: InputVisualState | undefined,
  disabled: boolean,
  hovered: boolean,
  focused: boolean,
  value: string,
): InputVisualState {
  if (disabled || forcedState === 'disabled') {
    return 'disabled';
  }

  if (forcedState) {
    return forcedState;
  }

  if (focused) {
    return 'focus';
  }

  if (hovered) {
    return 'hover';
  }

  if (value.trim().length > 0) {
    return 'filled';
  }

  return 'default';
}

function getFieldBorderColor(target: InputTarget, state: InputVisualState): string {
  if (target === 'destructive') {
    if (state === 'focus') {
      return borderSelect.destructive;
    }

    if (state === 'hover') {
      return borderAction.destructiveHover;
    }

    if (state === 'disabled') {
      return borderAction.disabled;
    }

    return borderAction.destructive;
  }

  if (state === 'focus') {
    return borderAction.focusLight;
  }

  if (state === 'hover') {
    return borderAction.hover;
  }

  if (state === 'disabled') {
    return borderAction.disabled;
  }

  return borderAction.normal;
}

function getFieldFocusShadow(target: InputTarget, state: InputVisualState): string {
  if (state !== 'focus') {
    return 'none';
  }

  return target === 'destructive' ? shadows.focusRing.lightDestructive.css : shadows.focusRing.light.css;
}

function FlagIcon({ disabled }: { disabled: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        position: 'relative',
        width: spacing.scale['20'],
        height: spacing.scale['20'],
        overflow: 'hidden',
        flexShrink: 0,
        opacity: disabled ? 0.5 : 1,
        mixBlendMode: disabled ? 'luminosity' : 'normal',
      }}
    >
      <span style={{ position: 'absolute', inset: 0, display: 'block' }}>
        <FlagBaseSvg />
      </span>
      <span style={{ position: 'absolute', inset: spacing.scale['0'] }}>
        <FlagGroupSvg />
      </span>
      <span style={{ position: 'absolute', inset: 0, display: 'block' }}>
        <FlagOverlaySvg />
      </span>
    </span>
  );
}

function IconSlot({
  size,
  disabled,
  children,
}: {
  size: number;
  disabled: boolean;
  children: React.ReactNode;
}) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: size,
        height: size,
        flexShrink: 0,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: disabled ? 0.5 : 1,
        fontSize: size,
        lineHeight: 1,
      }}
    >
      {children}
    </span>
  );
}

export const Input = /* @__PURE__ */ forwardRef<HTMLInputElement, InputProps>(function Input({
  id,
  className,
  style,
  type = 'default',
  size = 'md',
  target = 'default',
  state,
  disabled = false,
  label: labelProp,
  optionalLabel = '(optional)',
  helperText = 'Helper text',
  placeholder = 'Placeholder',
  value,
  defaultValue = '',
  externalLabel = 'Company',
  buttonLabel = 'Button',
  leadDropdownLabel = 'UK',
  tailDropdownLabel = 'EUR',
  badgeLabel = '⌘K',
  showLabel = true,
  showHelper = true,
  showFlag = true,
  showLeadDropdown = true,
  showLeadIcon = true,
  showBadge = true,
  showTailIcon = true,
  showTailDropdown = true,
  leadIcon,
  tailIcon,
  inputAriaLabel,
  htmlType,
  name,
  form,
  autoComplete,
  autoFocus,
  inputMode,
  required,
  readOnly,
  minLength,
  maxLength,
  pattern,
  min,
  max,
  step,
  'aria-label': ariaLabel = inputAriaLabel,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy,
  'aria-invalid': ariaInvalid = target === 'destructive' ? true : undefined,
  onValueChange,
  onButtonClick,
  onMouseEnter,
  onMouseLeave,
  ...rest
}, ref) {
  const label = labelProp ?? 'Label';

  const fieldId = useId();
  const inputId = `${fieldId}-input`;
  const helperId = `${fieldId}-helper`;
  // The visible label names the field. Without one, `label` or a generic name is announced.
  const hasVisibleLabel = showLabel && Boolean(label);
  const describedBy = [ariaDescribedBy, showHelper && helperText ? helperId : undefined].filter(Boolean).join(' ');

  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [uncontrolledValue, setUncontrolledValue] = useState(defaultValue);

  const sizeStyle = SIZE_STYLES[size];

  const resolvedValue = value ?? uncontrolledValue;

  const resolvedState = resolveVisualState(state, disabled, hovered, focused, resolvedValue);
  const componentDisabled = resolvedState === 'disabled';

  const hasFilledValue = resolvedState === 'filled' || resolvedValue.trim().length > 0;

  const fieldBorderColor = getFieldBorderColor(target, resolvedState);
  const fieldFocusShadow = getFieldFocusShadow(target, resolvedState);
  const helperColor =
    componentDisabled
      ? textBase.quaternary
      : target === 'destructive'
      ? textStatus.destructive
      : textBase.tertiary;

  const bodyTextColor = componentDisabled ? textBase.quaternary : textBase.primary;
  const tertiaryTextColor = componentDisabled ? textBase.quaternary : textBase.tertiary;
  const secondaryTextColor = componentDisabled ? textBase.quaternary : textBase.secondary;

  // Per Figma carbonscope: form fields render flat, no elevation shadow.
  const containerShadow = 'none';
  const sideBorderColor = componentDisabled ? borderAction.disabled : borderAction.normal;

  const handleMouseEnter: React.MouseEventHandler<HTMLDivElement> = (event) => {
    setHovered(true);
    onMouseEnter?.(event);
  };

  const handleMouseLeave: React.MouseEventHandler<HTMLDivElement> = (event) => {
    setHovered(false);
    onMouseLeave?.(event);
  };

  const handleInputChange: React.ChangeEventHandler<HTMLInputElement> = (event) => {
    if (value === undefined) {
      setUncontrolledValue(event.target.value);
    }

    onValueChange?.(event.target.value);
  };

  const fieldTypography = toTypographyStyle(typography.scale.captionL.regular);
  const mediumTypography = toTypographyStyle(typography.scale.captionL.medium);

  const leftFieldRadius = {
    borderTopLeftRadius: sizeStyle.fieldRadius,
    borderBottomLeftRadius: sizeStyle.fieldRadius,
    borderTopRightRadius: radius.scale['0'],
    borderBottomRightRadius: radius.scale['0'],
  };

  const rightFieldRadius = {
    borderTopLeftRadius: radius.scale['0'],
    borderBottomLeftRadius: radius.scale['0'],
    borderTopRightRadius: sizeStyle.fieldRadius,
    borderBottomRightRadius: sizeStyle.fieldRadius,
  };

  const fullFieldRadius = {
    borderRadius: sizeStyle.fieldRadius,
  };

  return (
    <div
      id={id}
      className={className}
      style={{
        // Fill: the field takes the width of its container.
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: spacing.scale['8'],
        minWidth: spacing.scale['144'],
        width: '100%',
        boxSizing: 'border-box',
        ...style,
      }}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...rest}
    >
      {showLabel ? (
        <div
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'flex-start',
            gap: spacing.scale['0'],
            padding: spacing.scale['0'],
          }}
        >
          <label
            htmlFor={inputId}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: spacing.scale['4'],
              margin: spacing.scale['0'],
              paddingInline: spacing.scale['0'],
              paddingBlock: spacing.scale['2'],
              whiteSpace: 'nowrap',
            }}
          >
            <span
              style={{
                color: textBase.primary,
                ...mediumTypography,
              }}
            >
              {label}
            </span>
            <span
              style={{
                color: textBase.tertiary,
                ...mediumTypography,
              }}
            >
              {optionalLabel}
            </span>
          </label>
        </div>
      ) : null}

      <div
        style={{
          width: '100%',
          display: 'flex',
          alignItems: 'stretch',
          gap: spacing.scale['0'],
          boxShadow: containerShadow,
        }}
      >
        {type === 'external' ? (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: sizeStyle.externalGap,
              paddingInline: sizeStyle.fieldPaddingX,
              paddingBlock: sizeStyle.fieldPaddingY,
              borderStyle: 'solid',
              borderTopWidth: border.width['1'],
              borderBottomWidth: border.width['1'],
              borderLeftWidth: border.width['1'],
              borderRightWidth: border.width['0'],
              borderColor: sideBorderColor,
              backgroundColor: bgSurface.neutralSubtle,
              ...leftFieldRadius,
            }}
          >
            {leadIcon ? (
              <>{leadIcon ?? <IconSlot size={spacing.scale['20']} disabled={componentDisabled}><IconEarthLine /></IconSlot>}</>
            ) : null}
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: spacing.scale['0'],
                paddingInline: spacing.scale['4'],
                paddingBlock: spacing.scale['0'],
              }}
            >
              <span
                style={{
                  color: bodyTextColor,
                  ...fieldTypography,
                  whiteSpace: 'nowrap',
                }}
              >
                {externalLabel}
              </span>
            </div>
          </div>
        ) : null}

        <div
          style={{
            display: 'flex',
            flex: '1 0 0',
            alignItems: 'center',
            minWidth: spacing.scale['0'],
            paddingInline: sizeStyle.fieldPaddingX,
            paddingBlock: sizeStyle.fieldPaddingY,
            borderStyle: 'solid',
            borderWidth: border.width['1'],
            borderColor: fieldBorderColor,
            backgroundColor: bgInput.normal,
            boxShadow: fieldFocusShadow,
            overflow: 'hidden',
            ...(type === 'default' ? fullFieldRadius : type === 'external' ? rightFieldRadius : leftFieldRadius),
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: spacing.scale['4'],
              flex: '1 0 0',
              minWidth: spacing.scale['0'],
            }}
          >
            {type !== 'external' && showFlag ? <FlagIcon disabled={componentDisabled} /> : null}

            {type !== 'external' && showLeadDropdown ? (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: spacing.scale['2'],
                  paddingLeft: spacing.scale['4'],
                  paddingRight: spacing.scale['0'],
                  paddingBlock: spacing.scale['0'],
                }}
              >
                <span
                  style={{
                    color: bodyTextColor,
                    ...mediumTypography,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {leadDropdownLabel}
                </span>
                <IconSlot size={spacing.scale['16']} disabled={componentDisabled}><IconArrowDownSLine /></IconSlot>
              </div>
            ) : null}

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: sizeStyle.inputContentGap,
                flex: '1 0 0',
                minWidth: spacing.scale['0'],
              }}
            >
              {type !== 'external' && showLeadIcon ? (
                <>{leadIcon ?? <IconSlot size={spacing.scale['20']} disabled={componentDisabled}><IconEarthLine /></IconSlot>}</>
              ) : null}

              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  flex: '1 0 0',
                  minWidth: spacing.scale['0'],
                  paddingInline: spacing.scale['4'],
                  paddingBlock: spacing.scale['0'],
                }}
              >
                <input
                  ref={ref}
                  id={inputId}
                  type={htmlType}
                  name={name}
                  form={form}
                  autoComplete={autoComplete}
                  autoFocus={autoFocus}
                  inputMode={inputMode}
                  required={required}
                  readOnly={readOnly}
                  minLength={minLength}
                  maxLength={maxLength}
                  pattern={pattern}
                  min={min}
                  max={max}
                  step={step}
                  aria-label={ariaLabel ?? (hasVisibleLabel || ariaLabelledBy ? undefined : labelProp || 'Input field')}
                  aria-labelledby={ariaLabelledBy}
                  aria-describedby={describedBy || undefined}
                  aria-invalid={ariaInvalid}
                  value={hasFilledValue ? (resolvedValue || 'Filled text') : resolvedValue}
                  placeholder={placeholder}
                  disabled={componentDisabled}
                  onChange={handleInputChange}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  style={{
                    flex: '1 0 0',
                    minWidth: spacing.scale['0'],
                    border: 'none',
                    outline: 'none',
                    backgroundColor: 'transparent',
                    color: hasFilledValue ? bodyTextColor : tertiaryTextColor,
                    padding: spacing.scale['0'],
                    margin: spacing.scale['0'],
                    ...fieldTypography,
                  }}
                />
              </div>
            </div>

            {showBadge ? (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'flex-start',
                  paddingInline: spacing.scale['4'],
                  paddingBlock: spacing.scale['0'],
                }}
              >
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: bgSurface.neutralSubtle,
                    borderRadius: radius.scale.sm,
                    paddingInline: spacing.scale['2'],
                    paddingBlock: spacing.scale['0'],
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      paddingInline: spacing.scale['4'],
                      paddingBlock: spacing.scale['0'],
                    }}
                  >
                    <span
                      style={{
                        color: secondaryTextColor,
                        ...mediumTypography,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {badgeLabel}
                    </span>
                  </div>
                </div>
              </div>
            ) : null}

            {showTailIcon ? <>{tailIcon ?? <IconSlot size={spacing.scale['20']} disabled={componentDisabled}><IconInformationLine /></IconSlot>}</> : null}

            {showTailDropdown ? (
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: spacing.scale['2'],
                  paddingLeft: spacing.scale['4'],
                  paddingRight: spacing.scale['0'],
                  paddingBlock: spacing.scale['0'],
                }}
              >
                <span
                  style={{
                    color: bodyTextColor,
                    ...mediumTypography,
                    whiteSpace: 'nowrap',
                  }}
                >
                  {tailDropdownLabel}
                </span>
                <IconSlot size={spacing.scale['16']} disabled={componentDisabled}><IconArrowDownSLine /></IconSlot>
              </div>
            ) : null}
          </div>
        </div>

        {type === 'button' ? (
          <button
            type="button"
            disabled={componentDisabled}
            onClick={onButtonClick}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: sizeStyle.buttonGap,
              paddingInline: sizeStyle.buttonPaddingX,
              paddingBlock: sizeStyle.buttonPaddingY,
              borderStyle: 'solid',
              borderTopWidth: border.width['1'],
              borderBottomWidth: border.width['1'],
              borderRightWidth: border.width['1'],
              borderLeftWidth: border.width['0'],
              borderColor: sideBorderColor,
              backgroundColor: palette.base.transparent,
              cursor: componentDisabled ? 'not-allowed' : 'pointer',
              ...rightFieldRadius,
            }}
          >
            <span
              style={{
                color: bodyTextColor,
                ...mediumTypography,
                whiteSpace: 'nowrap',
              }}
            >
              {buttonLabel}
            </span>
          </button>
        ) : null}
      </div>

      {showHelper ? (
        <div
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: spacing.scale['4'],
            paddingInline: spacing.scale['0'],
            paddingBlock: spacing.scale['2'],
          }}
        >
          <IconSlot size={spacing.scale['16']} disabled={componentDisabled}><IconInformationLine /></IconSlot>
          <span
            id={helperId}
            style={{
              color: helperColor,
              ...fieldTypography,
              whiteSpace: 'nowrap',
            }}
          >
            {helperText}
          </span>
        </div>
      ) : null}
    </div>
  );
});
