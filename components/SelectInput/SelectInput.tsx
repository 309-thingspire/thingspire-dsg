import React, { forwardRef, useCallback, useEffect, useId, useRef, useState } from 'react';

import { border, colors, radius, shadows, spacing, typography } from '../../style-tokens';
import { placeMenu, useIsomorphicLayoutEffect, useTopLayer } from '../shared/use-top-layer';

import type {
  SelectInputItem,
  SelectInputProps,
  SelectInputSize,
  SelectInputTarget,
  SelectInputVisualState,
} from './SelectInput.types';

const palette = colors.primitive.palette;
const textBase = colors.semantic.theme.text.base;
const textStatus = colors.semantic.theme.text.status;
const bgCheckbox = colors.semantic.theme.background.checkbox;

const NO_ITEMS: SelectInputItem[] = [];

type SizeStyle = {
  fieldPaddingY: number;
  fieldRadius: number;
  dropdownTop: number;
};

const SIZE_STYLES: Record<SelectInputSize, SizeStyle> = {
  md: {
    fieldPaddingY: spacing.scale['10'],
    fieldRadius: radius.scale.xl,
    dropdownTop: spacing.scale['48'],
  },
  sm: {
    fieldPaddingY: spacing.scale['6'],
    fieldRadius: radius.scale.lg,
    dropdownTop: spacing.scale['40'],
  },
};

function toTypographyStyle(token: {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
}) {
  return {
    fontFamily: token.fontFamily,
    fontSize: token.fontSize,
    fontWeight: token.fontWeight,
    lineHeight: `${token.lineHeight}px`,
    letterSpacing: `${token.letterSpacing}px`,
  };
}

// Single-line text that truncates with an ellipsis instead of widening the row.
const ELLIPSIS: React.CSSProperties = {
  whiteSpace: 'nowrap',
  overflow: 'hidden',
  textOverflow: 'ellipsis',
  minWidth: 0,
};

const MENU_MAX_HEIGHT = spacing.scale['320'];
const SCROLL_TRACK_INSET = spacing.scale['6'];
const SCROLL_THUMB_MIN = spacing.scale['24'];

function resolveVisualState(
  forcedState: SelectInputVisualState | undefined,
  disabled: boolean,
  hovered: boolean,
  focused: boolean,
  hasValue: boolean,
): SelectInputVisualState {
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

  if (hasValue) {
    return 'filled';
  }

  return 'default';
}

function getFieldBorderColor(target: SelectInputTarget, state: SelectInputVisualState): string {
  if (state === 'disabled') {
    return colors.semantic.theme.background.surface.neutralSubtle;
  }

  if (target === 'destructive') {
    if (state === 'hover') {
      return palette.red['5'];
    }

    if (state === 'focus') {
      return palette.red['6'];
    }

    return palette.red['4'];
  }

  if (state === 'hover') {
    return palette.gray['4'];
  }

  if (state === 'focus') {
    return colors.semantic.theme.border.action.focusLight;
  }

  return colors.semantic.theme.border.action.normal;
}

function getFieldFocusShadow(target: SelectInputTarget, state: SelectInputVisualState): string {
  if (state !== 'focus') {
    return 'none';
  }

  return target === 'destructive' ? shadows.focusRing.lightDestructive.css : shadows.focusRing.light.css;
}

function getAvatarBackground(optionId: string): string {
  switch (optionId) {
    case 'option-1':
      return palette.orange['3'];
    case 'option-2':
      return palette.purple['3'];
    case 'option-3':
      return palette.blue['3'];
    case 'option-4':
      return palette.orange['4'];
    case 'option-5':
      return palette.red['3'];
    case 'option-6':
      return palette.red['4'];
    case 'option-7':
      return palette.purple['4'];
    default:
      return colors.semantic.theme.border.action.normal;
  }
}

function getChipBackground(optionId: string): string {
  switch (optionId) {
    case 'option-2':
      return palette.blue['2'];
    case 'option-3':
      return palette.red['2'];
    case 'option-6':
      return palette.purple['2'];
    default:
      return colors.semantic.theme.background.surface.neutralSubtle;
  }
}

function getChipTextColor(optionId: string): string {
  switch (optionId) {
    case 'option-2':
      return palette.blue['11'];
    case 'option-3':
      return palette.red['11'];
    case 'option-6':
      return palette.purple['11'];
    default:
      return textBase.secondary;
  }
}

function UserIcon({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: spacing.scale['20'],
        height: spacing.scale['20'],
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color,
        flexShrink: 0,
      }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="6.5" r="2.75" stroke="currentColor" strokeWidth={border.width['1']} />
        <path
          d="M3.75 15.875C4.347 13.055 6.86 11 10 11C13.14 11 15.653 13.055 16.25 15.875"
          stroke="currentColor"
          strokeWidth={border.width['1']}
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

function InfoIcon({ color, size = 'md' }: { color: string; size?: 'md' | 'sm' }) {
  const iconSize = size === 'sm' ? spacing.scale['16'] : spacing.scale['20'];

  return (
    <span
      aria-hidden="true"
      style={{
        width: iconSize,
        height: iconSize,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color,
        flexShrink: 0,
      }}
    >
      <svg width={iconSize} height={iconSize} viewBox="0 0 20 20" fill="none">
        <circle cx="10" cy="10" r="6.75" stroke="currentColor" strokeWidth={border.width['1']} />
        <path d="M10 9.25V13" stroke="currentColor" strokeWidth={border.width['1']} strokeLinecap="round" />
        <circle cx="10" cy="6.75" r="0.875" fill="currentColor" />
      </svg>
    </span>
  );
}

function CheckIcon({ color }: { color: string }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: spacing.scale['20'],
        height: spacing.scale['20'],
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        color,
        flexShrink: 0,
      }}
    >
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
        <path
          d="M5.5 10.5L8.5 13.5L14.5 7.5"
          stroke="currentColor"
          strokeWidth={border.width['2']}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}

/**
 * Check state of a multi-select row. The row itself is the interactive
 * `role="option"` button, and a <button> may not contain another one, so
 * this draws the `Checkbox` look (size sm, default / checked) as plain
 * decoration instead of rendering the `Checkbox` component. Keep it in step
 * with Checkbox.tsx.
 */
function OptionCheckbox({ checked }: { checked: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: spacing.scale['16'],
        height: spacing.scale['16'],
        display: 'grid',
        placeItems: 'center',
        boxSizing: 'border-box',
        borderStyle: 'solid',
        borderWidth: checked ? border.width['0'] : border.width['1'],
        borderColor: checked ? palette.base.transparent : colors.semantic.theme.border.action.normal,
        borderRadius: radius.scale.xs,
        backgroundColor: checked ? bgCheckbox.checked : bgCheckbox.default,
      }}
    >
      {checked ? (
        <span
          style={{
            display: 'inline-flex',
            width: spacing.scale['8'],
            height: spacing.scale['6'],
            color: colors.semantic.theme.text.button.primary,
            overflow: 'visible',
          }}
        >
          <svg
            preserveAspectRatio="none"
            width="100%"
            height="100%"
            overflow="visible"
            viewBox="0 0 9.16211 7.23481"
            fill="none"
            style={{ display: 'block' }}
          >
            <path
              d="M0.58987 2.77053L3.50654 6.48481L8.58987 0.484813"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      ) : null}
    </span>
  );
}

function Avatar({
  optionId,
  label,
  src,
  dimmed = false,
}: {
  optionId: string;
  label: string;
  src?: string;
  dimmed?: boolean;
}) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: spacing.scale['20'],
        height: spacing.scale['20'],
        borderRadius: radius.scale.full,
        backgroundColor: getAvatarBackground(optionId),
        color: textBase.staticDark,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        opacity: dimmed ? 0.45 : 1,
        overflow: 'hidden',
      }}
    >
      {src ? (
        <img
          alt=""
          src={src}
          style={{
            width: '100%',
            height: '100%',
            display: 'block',
            objectFit: 'cover',
          }}
        />
      ) : (
        <span style={toTypographyStyle(typography.scale.captionS.medium)}>{label.slice(0, 2)}</span>
      )}
    </span>
  );
}

function ShortcutBadge({ label, disabled }: { label: string; disabled: boolean }) {
  return (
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
          backgroundColor: colors.semantic.theme.background.surface.neutralSubtle,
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
              color: disabled ? textBase.quaternary : textBase.secondary,
              ...toTypographyStyle(typography.scale.captionL.medium),
              whiteSpace: 'nowrap',
            }}
          >
            {label}
          </span>
        </div>
      </div>
    </div>
  );
}

export const SelectInput = /* @__PURE__ */ forwardRef<HTMLButtonElement, SelectInputProps>(function SelectInput({
  id,
  name,
  className,
  style,
  size = 'md',
  target = 'default',
  type = 'default',
  state,
  disabled = false,
  open,
  defaultOpen = false,
  label,
  optionalLabel,
  helperText,
  placeholder = 'Select...',
  showLabel = true,
  showHelper = true,
  showShortcutBadge = true,
  emptyText = 'No options',
  shortcutLabel,
  leadIcon,
  tailIcon,
  showLeadIcon = Boolean(leadIcon),
  showTailIcon = Boolean(tailIcon),
  items,
  selectedId: controlledSelectedId,
  defaultSelectedId,
  selectedIds: controlledSelectedIds,
  defaultSelectedIds = [],
  onSelectedIdChange,
  onSelectedIdsChange,
  onOpenChange,
  triggerAriaLabel,
  onMouseEnter,
  onMouseLeave,
  ...rest
}, ref) {

  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [uncontrolledSelectedId, setUncontrolledSelectedId] = useState<string | undefined>(defaultSelectedId);
  const [uncontrolledSelectedIds, setUncontrolledSelectedIds] = useState<string[]>(defaultSelectedIds);
  // The highlighted option: the one under the pointer, or the one the arrow keys moved to.
  const [activeOptionId, setActiveOptionId] = useState<string | null>(null);

  const menuId = useId();
  const labelId = `${menuId}-label`;
  const helperId = `${menuId}-helper`;
  const rootRef = useRef<HTMLDivElement>(null);
  const fieldRef = useRef<HTMLDivElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const menuScrollRef = useRef<HTMLDivElement>(null);
  const activeOptionRef = useRef<HTMLButtonElement>(null);
  // Only arrow-key moves scroll the menu; scrolling to a hovered row would move it under the pointer.
  const scrollToActiveRef = useRef(false);
  const [menuScroll, setMenuScroll] = useState({ top: 0, client: 0, scroll: 0 });

  // The menu hides the native scrollbar and draws its own thumb, so track
  // the scroll position to size and place that thumb.
  const syncMenuScroll = useCallback(() => {
    const node = menuScrollRef.current;
    if (!node) {
      return;
    }

    setMenuScroll((previous) =>
      previous.top === node.scrollTop && previous.client === node.clientHeight && previous.scroll === node.scrollHeight
        ? previous
        : { top: node.scrollTop, client: node.clientHeight, scroll: node.scrollHeight },
    );
  }, []);

  const normalizedItems = items ?? NO_ITEMS;

  const sizeStyle = SIZE_STYLES[size];

  const selectedId = controlledSelectedId ?? uncontrolledSelectedId;
  const selectedIds = controlledSelectedIds ?? uncontrolledSelectedIds;

  const selectedItem = normalizedItems.find((item) => item.id === selectedId);
  const selectedItems = normalizedItems.filter((item) => selectedIds.includes(item.id));

  const hasValue = type === 'multi-select' ? selectedItems.length > 0 : Boolean(selectedItem);

  const resolvedState = resolveVisualState(state, disabled, hovered, focused, hasValue);
  const componentDisabled = resolvedState === 'disabled';

  // `state="focus"` draws the Figma focus variant, which shows the menu. Real keyboard or pointer
  // focus only draws the focus ring: the menu opens on click or on a key.
  const isOpen = componentDisabled ? false : state === 'focus' ? true : open ?? uncontrolledOpen;

  const interactive = state === undefined;

  const fieldBorderColor = getFieldBorderColor(target, resolvedState);
  const fieldFocusShadow = getFieldFocusShadow(target, resolvedState);

  const fieldContentColor =
    componentDisabled
      ? textBase.quaternary
      : target === 'destructive' && hasValue && type !== 'multi-select'
      ? textStatus.destructive
      : textBase.primary;

  const placeholderColor = componentDisabled ? textBase.quaternary : textBase.secondary;
  const supportTextColor = componentDisabled ? textBase.quaternary : textBase.secondary;
  const helperColor =
    componentDisabled
      ? textBase.quaternary
      : target === 'destructive'
      ? textStatus.destructive
      : textBase.secondary;

  // Per Figma carbonscope: form-field controls render flat, no elevation
  // shadow. Focus ring still applies elsewhere via the focused state.
  const controlShadow = 'none';

  const fieldTypography = toTypographyStyle(typography.scale.captionL.regular);
  const mediumTypography = toTypographyStyle(typography.scale.captionL.medium);
  const captionMTypography = toTypographyStyle(typography.scale.captionM.regular);
  const captionMMediumTypography = toTypographyStyle(typography.scale.captionM.medium);

  const setOpenState = (nextOpen: boolean) => {
    if (nextOpen === isOpen) {
      return;
    }

    setActiveOptionId(null);

    if (open === undefined) {
      setUncontrolledOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  };

  const setSingleSelectedId = (nextSelectedId: string) => {
    if (controlledSelectedId === undefined) {
      setUncontrolledSelectedId(nextSelectedId);
    }

    onSelectedIdChange?.(nextSelectedId);
  };

  const setMultiSelectedIds = (nextSelectedIds: string[]) => {
    if (controlledSelectedIds === undefined) {
      setUncontrolledSelectedIds(nextSelectedIds);
    }

    onSelectedIdsChange?.(nextSelectedIds);
  };

  const handleTriggerClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (componentDisabled || !interactive) {
      return;
    }

    // Safari does not focus a button on click, and the keys below need the focus here.
    event.currentTarget.focus({ preventScroll: true });
    setOpenState(!isOpen);
  };

  const moveActiveOption = (index: number) => {
    const lastIndex = normalizedItems.length - 1;
    if (lastIndex === -1) {
      return;
    }

    scrollToActiveRef.current = true;
    setActiveOptionId(normalizedItems[Math.min(Math.max(index, 0), lastIndex)].id);
  };

  // The trigger keeps the focus; the highlighted option is announced through `aria-activedescendant`.
  const handleTriggerKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>) => {
    if (componentDisabled || !interactive || event.ctrlKey || event.metaKey) {
      return;
    }

    const lastIndex = normalizedItems.length - 1;
    const selectedIndex = normalizedItems.findIndex((item) =>
      type === 'multi-select' ? selectedIds.includes(item.id) : item.id === selectedId,
    );

    if (!isOpen) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp' || event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        setOpenState(true);
        moveActiveOption(selectedIndex !== -1 ? selectedIndex : event.key === 'ArrowUp' ? lastIndex : 0);
      }

      return;
    }

    const activeIndex = normalizedItems.findIndex((item) => item.id === activeOptionId);

    switch (event.key) {
      case 'ArrowDown':
        event.preventDefault();
        moveActiveOption(activeIndex !== -1 ? activeIndex + 1 : selectedIndex !== -1 ? selectedIndex : 0);
        break;
      case 'ArrowUp':
        event.preventDefault();
        moveActiveOption(activeIndex !== -1 ? activeIndex - 1 : selectedIndex !== -1 ? selectedIndex : lastIndex);
        break;
      case 'Home':
        event.preventDefault();
        moveActiveOption(0);
        break;
      case 'End':
        event.preventDefault();
        moveActiveOption(lastIndex);
        break;
      case 'Enter':
      case ' ':
        event.preventDefault();
        if (activeIndex !== -1) {
          handleOptionClick(normalizedItems[activeIndex]);
        } else {
          setOpenState(false);
        }
        break;
      case 'Escape':
        // `preventDefault` tells an enclosing Modal that this Esc is already used.
        event.preventDefault();
        setOpenState(false);
        break;
      default:
    }
  };

  const handleOptionClick = (item: SelectInputItem) => {
    if (componentDisabled || !interactive) {
      return;
    }

    if (type === 'multi-select') {
      const nextSelectedIds = selectedIds.includes(item.id)
        ? selectedIds.filter((selected) => selected !== item.id)
        : [...selectedIds, item.id];

      setMultiSelectedIds(nextSelectedIds);
      return;
    }

    setSingleSelectedId(item.id);
    setOpenState(false);
  };

  const handleBlur: React.FocusEventHandler<HTMLButtonElement> = (event) => {
    if (!interactive) {
      return;
    }

    const nextFocusedNode = event.relatedTarget as Node | null;

    if (nextFocusedNode && rootRef.current?.contains(nextFocusedNode)) {
      return;
    }

    setFocused(false);
    setOpenState(false);
  };

  // A press outside closes the menu even when the trigger never had the focus (Safari).
  // Subscribes again on every render while open, so it always calls the current `setOpenState`.
  useEffect(() => {
    if (!isOpen || !interactive) {
      return undefined;
    }

    const handlePointerDown = (event: PointerEvent) => {
      if (!rootRef.current?.contains(event.target as Node)) {
        setOpenState(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  });

  useIsomorphicLayoutEffect(() => {
    if (isOpen && scrollToActiveRef.current) {
      scrollToActiveRef.current = false;
      activeOptionRef.current?.scrollIntoView({ block: 'nearest' });
    }
  }, [isOpen, activeOptionId]);

  useIsomorphicLayoutEffect(() => {
    if (isOpen) {
      syncMenuScroll();
    }
  }, [isOpen, normalizedItems, syncMenuScroll]);

  useTopLayer(isOpen && interactive, fieldRef, menuRef, (anchor, menu) => ({
    ...placeMenu(anchor, menu, { offset: sizeStyle.dropdownTop }),
    left: anchor.left,
    width: anchor.width,
  }));

  const menuScrollable = menuScroll.scroll > menuScroll.client + 1;
  const scrollTrack = Math.max(menuScroll.client - SCROLL_TRACK_INSET * 2, 0);
  const scrollThumb = menuScrollable
    ? Math.max(SCROLL_THUMB_MIN, Math.round((scrollTrack * menuScroll.client) / menuScroll.scroll))
    : 0;
  const scrollThumbTop = menuScrollable
    ? SCROLL_TRACK_INSET +
      Math.round(((scrollTrack - scrollThumb) * menuScroll.top) / (menuScroll.scroll - menuScroll.client))
    : 0;

  const displayedChips = selectedItems.slice(0, 3);
  const remainingChipCount = Math.max(selectedItems.length - displayedChips.length, 0);

  const renderTextContent = () => {
    if (type === 'multi-select') {
      if (!hasValue) {
        return (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              flex: '1 0 0',
              minWidth: spacing.scale['0'],
              paddingInline: spacing.scale['4'],
              paddingBlock: spacing.scale['0'],
            }}
          >
            <span
              style={{
                ...fieldTypography,
                color: placeholderColor,
                ...ELLIPSIS,
              }}
            >
              {placeholder}
            </span>
          </div>
        );
      }

      return (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: spacing.scale['4'],
            flex: '1 0 0',
            minWidth: spacing.scale['0'],
            paddingInline: spacing.scale['4'],
            paddingBlock: spacing.scale['0'],
          }}
        >
          {displayedChips.map((item) => (
            <div
              key={item.id}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: spacing.scale['0'],
                borderStyle: 'solid',
                borderWidth: border.width['1'],
                borderColor: colors.semantic.theme.background.button.tertiaryHover,
                borderRadius: radius.scale.sm,
                backgroundColor: getChipBackground(item.id),
                paddingInline: spacing.primitive['3'],
                paddingBlock: spacing.scale['2'],
                minWidth: 0,
              }}
            >
              <span
                style={{
                  ...captionMMediumTypography,
                  color: getChipTextColor(item.id),
                  ...ELLIPSIS,
                }}
              >
                {item.label}
              </span>
            </div>
          ))}

          {remainingChipCount > 0 ? (
            <span
              style={{
                ...captionMTypography,
                color: supportTextColor,
                whiteSpace: 'nowrap',
              }}
            >
              +{remainingChipCount}
            </span>
          ) : null}
        </div>
      );
    }

    if (!selectedItem) {
      return (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            flex: '1 0 0',
            minWidth: spacing.scale['0'],
            paddingInline: spacing.scale['4'],
            paddingBlock: spacing.scale['0'],
          }}
        >
          <span
            style={{
              ...fieldTypography,
              color: placeholderColor,
              ...ELLIPSIS,
            }}
          >
            {placeholder}
          </span>
        </div>
      );
    }

    return (
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: spacing.scale['4'],
          flex: '1 0 0',
          minWidth: spacing.scale['0'],
          paddingInline: spacing.scale['4'],
          paddingBlock: spacing.scale['0'],
        }}
      >
        <span
          style={{
            ...fieldTypography,
            ...ELLIPSIS,
            flex: '0 1 auto',
            color: fieldContentColor,
          }}
        >
          {selectedItem.label}
          {selectedItem.supportText ? (
            <span
              style={{
                ...captionMTypography,
                color: supportTextColor,
                marginLeft: spacing.scale['4'],
              }}
            >
              {selectedItem.supportText}
            </span>
          ) : null}
        </span>
      </div>
    );
  };

  // The visible label names the field. Without one, `label` or a generic name is announced.
  const labelledBy = triggerAriaLabel === undefined && showLabel && label ? labelId : undefined;
  const accessibleName = triggerAriaLabel ?? (labelledBy ? undefined : label || 'Select input');
  const activeOptionIndex = normalizedItems.findIndex((item) => item.id === activeOptionId);

  // A `<button>` never sends a value with its form, so a `name` adds one hidden field per selected item.
  // Nothing is sent while the field is empty or disabled, nor for the sample options drawn without `items`.
  const submittedIds =
    !name || componentDisabled || !items?.length
      ? []
      : (type === 'multi-select' ? selectedItems : selectedItem ? [selectedItem] : []).map((item) => item.id);

  const triggerIconColor = componentDisabled ? textBase.quaternary : hasValue ? fieldContentColor : placeholderColor;

  return (
    <div
      id={id}
      ref={rootRef}
      className={className}
      style={{
        // Fill: the field takes the width of its container.
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: spacing.scale['8'],
        width: '100%',
        minWidth: spacing.scale['144'],
        boxSizing: 'border-box',
        ...style,
      }}
      onMouseEnter={(event) => {
        if (interactive) {
          setHovered(true);
        }

        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        if (interactive) {
          setHovered(false);
        }

        onMouseLeave?.(event);
      }}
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
          <div
            id={labelId}
            style={{
              display: 'flex',
              alignItems: 'flex-start',
              gap: spacing.scale['4'],
              paddingInline: spacing.scale['0'],
              paddingBlock: spacing.scale['2'],
              whiteSpace: 'nowrap',
            }}
          >
            <span style={{ color: textBase.primary, ...mediumTypography }}>{label}</span>
            {optionalLabel ? <span style={{ color: textBase.secondary, ...mediumTypography }}>{optionalLabel}</span> : null}
          </div>
        </div>
      ) : null}

      <div
        ref={fieldRef}
        style={{
          width: '100%',
          position: 'relative',
          display: 'flex',
          alignItems: 'stretch',
          boxShadow: controlShadow,
        }}
      >
        {isOpen ? (
          <div
            ref={menuRef}
            id={menuId}
            role="listbox"
            aria-label={accessibleName}
            aria-labelledby={labelledBy}
            aria-multiselectable={type === 'multi-select' ? true : undefined}
            // Keeps the focus on the trigger while the menu is pressed or scrolled.
            onMouseDown={(event) => event.preventDefault()}
            style={{
              position: 'absolute',
              top: sizeStyle.dropdownTop,
              left: spacing.scale['0'],
              right: spacing.scale['0'],
              zIndex: 1,
              boxSizing: 'border-box',
              backgroundColor: colors.semantic.theme.background.surface.default,
              borderStyle: 'solid',
              borderWidth: border.width['1'],
              borderColor: colors.semantic.theme.border.action.normal,
              borderRadius: sizeStyle.fieldRadius,
              boxShadow: shadows.elevation.lg.css,
              overflow: 'hidden',
              margin: spacing.scale['0'],
              padding: spacing.scale['0'],
              color: 'inherit',
            }}
          >
            <div
              ref={menuScrollRef}
              onScroll={syncMenuScroll}
              style={{
                boxSizing: 'border-box',
                maxHeight: MENU_MAX_HEIGHT - border.width['1'] * 2,
                paddingInline: spacing.scale['0'],
                paddingBlock: spacing.scale['4'],
                display: 'flex',
                flexDirection: 'column',
                gap: spacing.scale['0'],
                // One scrollbar only: the native one is hidden (the thumb below
                // replaces it) and rows never scroll sideways.
                overflowY: 'auto',
                overflowX: 'hidden',
                scrollbarWidth: 'none',
              }}
            >
            {normalizedItems.length === 0 ? (
              <span
                role="presentation"
                style={{
                  ...fieldTypography,
                  color: textBase.secondary,
                  paddingInline: spacing.scale['12'],
                  paddingBlock: spacing.scale['8'],
                }}
              >
                {emptyText}
              </span>
            ) : null}

            {normalizedItems.map((item, index) => {
              const selected = type === 'multi-select' ? selectedIds.includes(item.id) : item.id === selectedId;
              const activeBackground = selected || activeOptionId === item.id ? colors.semantic.theme.background.button.tertiary : palette.base.transparent;

              return (
                <div
                  key={item.id}
                  style={{
                    width: '100%',
                    boxSizing: 'border-box',
                    flexShrink: 0,
                    display: 'flex',
                    alignItems: 'center',
                    gap: spacing.scale['0'],
                    paddingInline: spacing.scale['6'],
                    paddingBlock: spacing.scale['2'],
                  }}
                >
                  <button
                    ref={activeOptionId === item.id ? activeOptionRef : undefined}
                    id={`${menuId}-option-${index}`}
                    type="button"
                    role="option"
                    tabIndex={-1}
                    aria-selected={selected}
                    onMouseEnter={() => setActiveOptionId(item.id)}
                    onMouseLeave={() => setActiveOptionId(null)}
                    onClick={() => handleOptionClick(item)}
                    style={{
                      width: '100%',
                      minWidth: 0,
                      boxSizing: 'border-box',
                      display: 'flex',
                      alignItems: 'center',
                      gap: spacing.scale['4'],
                      padding: spacing.scale['6'],
                      borderStyle: 'solid',
                      borderWidth: border.width['0'],
                      borderRadius: radius.scale.sm,
                      backgroundColor: activeBackground,
                      color: textBase.primary,
                      textAlign: 'left',
                      cursor: componentDisabled ? 'not-allowed' : 'pointer',
                    }}
                    disabled={componentDisabled}
                  >
                    {type === 'multi-select' ? (
                      <span style={{ display: 'inline-flex', padding: spacing.scale['2'], flexShrink: 0 }}>
                        <OptionCheckbox checked={selected} />
                      </span>
                    ) : null}

                    {item.avatarLabel || item.avatarSrc ? (
                      <Avatar optionId={item.id} label={item.avatarLabel ?? item.label} src={item.avatarSrc} />
                    ) : null}

                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: spacing.scale['4'],
                        flex: '1 0 0',
                        minWidth: spacing.scale['0'],
                        overflow: 'hidden',
                        paddingInline: spacing.scale['4'],
                        paddingBlock: spacing.scale['0'],
                      }}
                    >
                      {/* Label and support text share one line that ends in an
                          ellipsis, so a long name never widens the menu. */}
                      <span style={{ ...fieldTypography, ...ELLIPSIS, flex: '0 1 auto', color: textBase.primary }}>
                        {item.label}
                        {item.supportText ? (
                          <span style={{ ...captionMTypography, color: textBase.secondary, marginLeft: spacing.scale['4'] }}>
                            {item.supportText}
                          </span>
                        ) : null}
                      </span>

                      {type === 'multi-select' && item.badgeLabel ? (
                        <span
                          style={{
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            borderStyle: 'solid',
                            borderWidth: border.width['1'],
                            borderColor: colors.semantic.theme.background.button.tertiaryHover,
                            borderRadius: radius.scale.xs,
                            backgroundColor: palette.red['2'],
                            paddingInline: spacing.scale['2'],
                            paddingBlock: spacing.scale['0'],
                            flexShrink: 0,
                          }}
                        >
                          <span style={{ ...captionMMediumTypography, color: palette.red['11'], whiteSpace: 'nowrap' }}>
                            {item.badgeLabel}
                          </span>
                        </span>
                      ) : null}
                    </span>

                    {type !== 'multi-select' && selected ? <CheckIcon color={textBase.secondary} /> : null}
                  </button>
                </div>
              );
            })}

            </div>

            {menuScrollable ? (
              <div
                aria-hidden="true"
                style={{
                  position: 'absolute',
                  top: spacing.scale['0'],
                  right: spacing.scale['0'],
                  bottom: spacing.scale['0'],
                  width: spacing.scale['16'],
                  pointerEvents: 'none',
                }}
              >
                <div
                  style={{
                    position: 'absolute',
                    top: scrollThumbTop,
                    left: '50%',
                    width: spacing.scale['4'],
                    height: scrollThumb,
                    marginLeft: -spacing.scale['4'] / 2,
                    borderRadius: radius.scale.full,
                    backgroundColor: colors.semantic.theme.background.surface.neutralSubtle,
                  }}
                />
              </div>
            ) : null}
          </div>
        ) : null}

        <button
          ref={ref}
          type="button"
          role="combobox"
          aria-label={accessibleName}
          aria-labelledby={labelledBy}
          aria-describedby={showHelper && helperText ? helperId : undefined}
          aria-invalid={target === 'destructive' ? true : undefined}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={isOpen ? menuId : undefined}
          aria-activedescendant={isOpen && activeOptionIndex !== -1 ? `${menuId}-option-${activeOptionIndex}` : undefined}
          disabled={componentDisabled}
          onClick={handleTriggerClick}
          onKeyDown={handleTriggerKeyDown}
          onKeyUp={(event) => {
            // Firefox clicks the button on Space key-up, which would undo the key-down above.
            if (event.key === ' ') {
              event.preventDefault();
            }
          }}
          onFocus={() => {
            if (interactive) {
              setFocused(true);
            }
          }}
          onBlur={handleBlur}
          style={{
            width: '100%',
            display: 'flex',
            alignItems: 'center',
            gap: spacing.scale['0'],
            paddingInline: spacing.scale['12'],
            paddingBlock: sizeStyle.fieldPaddingY,
            borderStyle: 'solid',
            borderWidth: border.width['1'],
            borderColor: fieldBorderColor,
            borderRadius: sizeStyle.fieldRadius,
            backgroundColor: colors.semantic.theme.background.surface.default,
            boxShadow: fieldFocusShadow,
            textAlign: 'left',
            cursor: componentDisabled ? 'not-allowed' : 'pointer',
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
            {type === 'avatar' ? (
              <Avatar
                optionId={selectedItem?.id ?? 'option-1'}
                label={selectedItem?.avatarLabel ?? selectedItem?.label.slice(0, 1) ?? ''}
                src={selectedItem?.avatarSrc}
                dimmed={componentDisabled}
              />
            ) : showLeadIcon ? (
              leadIcon ? (
                <>{leadIcon}</>
              ) : (
                <UserIcon color={triggerIconColor} />
              )
            ) : null}

            {renderTextContent()}

            {showShortcutBadge && shortcutLabel ? <ShortcutBadge label={shortcutLabel} disabled={componentDisabled} /> : null}
            {showTailIcon ? (tailIcon ? <>{tailIcon}</> : <InfoIcon color={triggerIconColor} />) : null}
          </div>
        </button>
      </div>

      {showHelper && helperText ? (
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
          <InfoIcon color={helperColor} size="sm" />
          <span id={helperId} style={{ color: helperColor, ...fieldTypography }}>{helperText}</span>
        </div>
      ) : null}

      {submittedIds.map((itemId) => (
        <input key={itemId} type="hidden" name={name} value={itemId} />
      ))}
    </div>
  );
});
