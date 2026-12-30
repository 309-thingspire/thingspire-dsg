import React, { forwardRef, useEffect, useId, useImperativeHandle, useRef, useState } from 'react';

import { border, colors, radius, shadows, spacing, typography } from '../../style-tokens';
import { placeMenu, useTopLayer } from '../shared/use-top-layer';
import { isFocusVisible } from '../shared/focus-visible';
import {
  IconArrowDownSLine,
  IconArrowRightSLine,
  IconArrowUpSLine,
  IconCheckLine,
  IconFileLine,
  IconHashtag,
  IconSettingsLine,
} from '../icons';

import { CheckboxMark } from '../Checkbox/Checkbox';

import type {
  DropdownItem,
  DropdownItemType,
  DropdownMenuWidth,
  DropdownProps,
  DropdownSelectMode,
  DropdownSize,
  DropdownVariant,
  DropdownVisualState,
} from './Dropdown.types';

const palette = colors.primitive.palette;
const textBase = colors.semantic.theme.text.base;

const MENU_WIDTH_MAP: Record<DropdownMenuWidth, number> = {
  compact: spacing.scale['160'] + spacing.scale['20'],
  regular: spacing.scale['224'] + spacing.scale['16'],
  wide: spacing.scale['320'],
};

const NO_ITEMS: DropdownItem[] = [];

// Distance from the top of the trigger to the menu: the trigger's height plus the gap.
const MENU_TOP = spacing.scale['40'] + spacing.scale['8'];

function resolveVisualState(
  forcedState: DropdownVisualState | undefined,
  disabled: boolean,
  hovered: boolean,
  focused: boolean,
): DropdownVisualState {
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

function getRowHeight(variant: DropdownVariant): number {
  if (variant === 'extended') {
    return spacing.scale['52'];
  }

  return spacing.scale['36'];
}

function getAvatarSize(variant: DropdownVariant, size: DropdownSize): number {
  if (variant === 'extended' && size === 'lg') {
    return spacing.scale['32'];
  }

  return spacing.scale['20'];
}

// Each part of a row shows when the item brings its content, or when the item asks for it.
function shouldShowLeadingIcon(itemType: DropdownItemType, item: DropdownItem): boolean {
  return item.showLeadingIcon ?? (Boolean(item.leadingIcon) || itemType === 'avatar');
}

function shouldShowBadge(item: DropdownItem): boolean {
  return (item.showBadge ?? true) && Boolean(item.badgeLabel);
}

function shouldShowToggle(item: DropdownItem): boolean {
  return item.showToggle ?? item.toggleActive !== undefined;
}

function shouldShowTailIcon(item: DropdownItem): boolean {
  return item.showTailIcon ?? Boolean(item.tailIcon);
}

function Chevron({ open, disabled }: { open: boolean; disabled: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: spacing.scale['20'],
        height: spacing.scale['20'],
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {open ? (
        <IconArrowUpSLine
          aria-hidden
          style={{
            width: spacing.scale['16'],
            height: spacing.scale['16'],
            display: 'block',
            color: colors.semantic.theme.icon.base.primary,
            opacity: disabled ? 0.5 : 1,
          }}
        />
      ) : (
        <IconArrowDownSLine
          aria-hidden
          style={{
            width: spacing.scale['16'],
            height: spacing.scale['16'],
            display: 'block',
            color: colors.semantic.theme.icon.base.primary,
            opacity: disabled ? 0.5 : 1,
          }}
        />
      )}
    </span>
  );
}

function CheckMark({ disabled }: { disabled: boolean }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: spacing.scale['20'],
        height: spacing.scale['20'],
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <IconCheckLine
        aria-hidden
        style={{
          width: '100%',
          height: '100%',
          display: 'block',
          color: colors.semantic.theme.icon.base.primary,
          opacity: disabled ? 0.4 : 1,
        }}
      />
    </span>
  );
}

export const Dropdown = /* @__PURE__ */ forwardRef<HTMLButtonElement, DropdownProps>(function Dropdown({
  id,
  className,
  style,
  label = 'Select...',
  variant = 'select',
  state,
  selectMode = 'single',
  itemType = 'default',
  size = 'md',
  width = 'regular',
  position = 'left',
  open,
  defaultOpen = false,
  disabled = false,
  showScrollbar = false,
  emptyText = 'No options',
  items,
  selectedIds: controlledSelectedIds,
  defaultSelectedIds = [],
  onSelectedIdsChange,
  onOpenChange,
  onItemClick,
}, ref) {
  const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
  const [uncontrolledSelectedIds, setUncontrolledSelectedIds] = useState<string[]>(defaultSelectedIds);
  const [hoveredItemId, setHoveredItemId] = useState<string | null>(null);
  const [focusedItemId, setFocusedItemId] = useState<string | null>(null);
  const [triggerFocused, setTriggerFocused] = useState(false);

  const menuId = useId();
  const triggerId = `${menuId}-trigger`;
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  // Which item takes the focus once a menu opened from the keyboard is on screen.
  const pendingFocusRef = useRef<'first' | 'last' | null>(null);

  useImperativeHandle(ref, () => triggerRef.current as HTMLButtonElement, []);

  const isOpen = open ?? uncontrolledOpen;
  const selectedIds = controlledSelectedIds ?? uncontrolledSelectedIds;

  const normalizedItems = items ?? NO_ITEMS;

  const menuWidth = MENU_WIDTH_MAP[width];
  const menuRole = variant === 'select' ? 'listbox' : 'menu';
  const optionRole = variant === 'select' ? 'option' : 'menuitem';

  const componentDisabled = disabled || state === 'disabled';

  const setOpenState = (nextOpen: boolean) => {
    if (nextOpen === isOpen) {
      return;
    }

    if (open === undefined) {
      setUncontrolledOpen(nextOpen);
    }

    onOpenChange?.(nextOpen);
  };

  const setSelectedState = (nextSelected: string[]) => {
    if (controlledSelectedIds === undefined) {
      setUncontrolledSelectedIds(nextSelected);
    }

    onSelectedIdsChange?.(nextSelected);
  };

  const getEnabledItems = () =>
    Array.from(menuRef.current?.querySelectorAll<HTMLButtonElement>(`[role="${optionRole}"]:not(:disabled), [role="menuitemcheckbox"]:not(:disabled)`) ?? []);

  // Closing removes the focused item from the page, so the focus goes back to the trigger first.
  const closeAndRestoreFocus = () => {
    if (menuRef.current?.contains(document.activeElement)) {
      triggerRef.current?.focus({ preventScroll: true });
    }

    setOpenState(false);
  };

  const handleTriggerClick = (event: React.MouseEvent<HTMLButtonElement>) => {
    if (componentDisabled) {
      return;
    }

    // `detail` is 0 when Enter or Space made the click.
    pendingFocusRef.current = !isOpen && event.detail === 0 ? 'first' : null;
    setOpenState(!isOpen);
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (componentDisabled || event.ctrlKey || event.metaKey) {
      return;
    }

    if (event.key === 'Escape') {
      if (isOpen) {
        // `preventDefault` tells an enclosing Modal that this Esc is already used.
        event.preventDefault();
        closeAndRestoreFocus();
      }

      return;
    }

    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();

      if (!isOpen) {
        pendingFocusRef.current = event.key === 'ArrowDown' ? 'first' : 'last';
        setOpenState(true);
        return;
      }

      const enabledItems = getEnabledItems();
      const index = enabledItems.indexOf(document.activeElement as HTMLButtonElement);
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const start = index === -1 && step === -1 ? 0 : index;
      enabledItems[(start + step + enabledItems.length) % enabledItems.length]?.focus();
      return;
    }

    if (isOpen && (event.key === 'Home' || event.key === 'End')) {
      const enabledItems = getEnabledItems();
      event.preventDefault();
      enabledItems[event.key === 'Home' ? 0 : enabledItems.length - 1]?.focus();
    }
  };

  useEffect(() => {
    if (!isOpen || !pendingFocusRef.current) {
      return;
    }

    const enabledItems = getEnabledItems();
    const selectedItem = enabledItems.find((node) => node.getAttribute('aria-selected') === 'true');
    const edgeItem = pendingFocusRef.current === 'first' ? enabledItems[0] : enabledItems[enabledItems.length - 1];
    pendingFocusRef.current = null;
    (selectedItem ?? edgeItem)?.focus();
  }, [isOpen]);

  // A press outside closes the menu. Subscribes again on every render while open, so it always
  // calls the current `setOpenState`.
  useEffect(() => {
    if (!isOpen) {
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

  useTopLayer(isOpen, rootRef, menuRef, (anchor, menu) =>
    placeMenu(anchor, menu, { offset: MENU_TOP, align: position }),
  );

  const handleItemSelection = (item: DropdownItem, itemDisabled: boolean) => {
    if (itemDisabled) {
      return;
    }

    onItemClick?.(item);

    if (shouldShowToggle(item)) {
      item.onToggleChange?.(!item.toggleActive);
    }

    if (variant !== 'select') {
      return;
    }

    if (selectMode === 'multiple') {
      const nextSelected = selectedIds.includes(item.id)
        ? selectedIds.filter((idValue) => idValue !== item.id)
        : [...selectedIds, item.id];

      setSelectedState(nextSelected);
      return;
    }

    setSelectedState([item.id]);
    closeAndRestoreFocus();
  };

  const triggerVisualState = resolveVisualState(state, componentDisabled, false, triggerFocused);
  const triggerDisabled = triggerVisualState === 'disabled';

  return (
    <div
      id={id}
      ref={rootRef}
      className={className}
      onKeyDown={handleKeyDown}
      onBlur={(event) => {
        // Tab moved on to something outside. A null target (the window lost the focus) keeps the menu.
        if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) {
          setOpenState(false);
        }
      }}
      style={{
        position: 'relative',
        display: 'inline-flex',
        flexDirection: 'column',
        alignItems: position === 'right' ? 'flex-end' : 'flex-start',
        gap: spacing.scale['8'],
        ...style,
      }}
    >
      <button
        ref={triggerRef}
        id={triggerId}
        type="button"
        aria-haspopup={menuRole}
        aria-expanded={isOpen}
        aria-controls={menuId}
        disabled={triggerDisabled}
        onClick={handleTriggerClick}
        onFocus={(event) => setTriggerFocused(isFocusVisible(event.target))}
        onBlur={() => setTriggerFocused(false)}
        style={{
          minHeight: spacing.scale['40'],
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: position === 'right' ? 'flex-end' : 'center',
          gap: spacing.scale['4'],
          paddingInline: spacing.scale['12'],
          paddingBlock: spacing.scale['10'],
          borderStyle: 'solid',
          borderWidth: border.width['1'],
          borderColor: colors.semantic.theme.border.action.normal,
          borderRadius: radius.scale.xl,
          backgroundColor: colors.semantic.theme.background.surface.default,
          boxShadow: triggerFocused ? shadows.focusRing.light.css : 'none',
          color: textBase.primary,
          cursor: triggerDisabled ? 'not-allowed' : 'pointer',
          boxSizing: 'border-box',
        }}
      >
        <span
          style={{
            ...toTypographyStyle(typography.scale.captionL.medium),
            color: triggerDisabled ? textBase.quaternary : textBase.primary,
            paddingInline: spacing.scale['4'],
          }}
        >
          {label}
        </span>
        <span
          style={{
            width: spacing.scale['20'],
            height: spacing.scale['20'],
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Chevron open={isOpen} disabled={triggerDisabled} />
        </span>
      </button>

      {isOpen ? (
        <div
          id={menuId}
          ref={menuRef}
          role={menuRole}
          aria-labelledby={triggerId}
          aria-multiselectable={variant === 'select' && selectMode === 'multiple' ? true : undefined}
          style={{
            position: 'absolute',
            top: MENU_TOP,
            [position === 'right' ? 'right' : 'left']: spacing.scale['0'],
            width: menuWidth,
            maxWidth: '100vw',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'stretch',
            gap: spacing.scale['0'],
            paddingBlock: spacing.scale['4'],
            paddingInline: spacing.scale['0'],
            margin: spacing.scale['0'],
            color: 'inherit',
            overflow: 'visible',
            borderStyle: 'solid',
            borderWidth: border.width['1'],
            borderColor: colors.semantic.theme.border.action.normal,
            borderRadius: radius.scale.xl,
            backgroundColor: colors.semantic.theme.background.surface.default,
            boxShadow: shadows.elevation.lg.css,
            boxSizing: 'border-box',
            zIndex: spacing.scale['20'],
          }}
        >
          {normalizedItems.length === 0 ? (
            <p
              style={{
                margin: spacing.scale['0'],
                paddingInline: spacing.scale['16'],
                paddingBlock: spacing.scale['8'],
                color: textBase.secondary,
                ...toTypographyStyle(typography.scale.captionL.regular),
              }}
            >
              {emptyText}
            </p>
          ) : null}

          {normalizedItems.map((item) => {
            const itemHovered = hoveredItemId === item.id;
            const itemFocused = focusedItemId === item.id;
            const forcedState = item.state ?? state;
            const itemDisabled = componentDisabled || item.disabled === true;
            const visualState = resolveVisualState(forcedState, itemDisabled, itemHovered, itemFocused);
            const isDisabled = visualState === 'disabled';
            const isSelected = selectedIds.includes(item.id);

            const showLeadingIcon = shouldShowLeadingIcon(itemType, item);
            const showBadge = shouldShowBadge(item);
            const showToggle = shouldShowToggle(item);
            const showTailIcon = shouldShowTailIcon(item);

            const rowHeight = getRowHeight(variant);
            const avatarSize = getAvatarSize(variant, size);

            const labelColor = isDisabled ? textBase.quaternary : textBase.primary;
            const subTextColor = isDisabled ? textBase.quaternary : textBase.secondary;

            const overlayBackground = (() => {
              if (isSelected && variant === 'select') {
                if (visualState === 'hover') {
                  return colors.semantic.theme.background.button.tertiaryHover;
                }

                return colors.semantic.theme.background.button.tertiary;
              }

              if (visualState === 'hover') {
                return colors.semantic.theme.background.button.tertiary;
              }

              return palette.base.transparent;
            })();

            const wrapBorderColor = visualState === 'focus' ? colors.semantic.theme.border.action.focusLight : palette.base.transparent;
            const wrapBoxShadow = visualState === 'focus' ? shadows.focusRing.light.css : 'none';

            const labelTypography = typography.scale.captionL.regular;
            const supportTypography = typography.scale.captionM.regular;
            const avatarTypography = avatarSize === spacing.scale['32'] ? typography.scale.captionL.medium : typography.scale.captionM.medium;

            const leadIconElement = (() => {
              if (!showLeadingIcon) {
                return null;
              }

              if (item.leadingIcon) {
                return item.leadingIcon;
              }

              if (itemType === 'avatar') {
                return (
                  <span
                    aria-hidden="true"
                    style={{
                      width: avatarSize,
                      height: avatarSize,
                      borderRadius: radius.scale.full,
                      backgroundColor: palette.green['8'],
                      opacity: isDisabled ? 0.5 : 1,
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: textBase.staticWhite,
                      ...toTypographyStyle(avatarTypography),
                    }}
                  >
                    {item.avatarText ?? item.label.slice(0, 1)}
                  </span>
                );
              }

              if (variant === 'extended' && size === 'lg') {
                return (
                  <span
                    aria-hidden="true"
                    style={{
                      width: spacing.scale['32'],
                      height: spacing.scale['32'],
                      borderRadius: radius.scale.full,
                      backgroundColor: palette.blue['1'],
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <span
                      style={{
                        width: spacing.scale['16'],
                        height: spacing.scale['16'],
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                      }}
                    >
                      <IconFileLine
                        aria-hidden
                        style={{
                          width: '100%',
                          height: '100%',
                          display: 'block',
                          color: colors.semantic.theme.icon.base.primary,
                          opacity: isDisabled ? 0.4 : 1,
                        }}
                      />
                    </span>
                  </span>
                );
              }

              const LeadIcon = variant === 'select' ? IconHashtag : IconFileLine;

              return (
                <span
                  aria-hidden="true"
                  style={{
                    width: spacing.scale['20'],
                    height: spacing.scale['20'],
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <LeadIcon
                    aria-hidden
                    style={{
                      width: '100%',
                      height: '100%',
                      display: 'block',
                      color: colors.semantic.theme.icon.base.primary,
                      opacity: isDisabled ? 0.4 : 1,
                    }}
                  />
                </span>
              );
            })();

            const tailElement = (() => {
              if (variant === 'select' && selectMode === 'single' && isSelected) {
                return (
                  <span
                    aria-hidden="true"
                    style={{
                      width: spacing.scale['20'],
                      height: spacing.scale['20'],
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    <CheckMark disabled={isDisabled} />
                  </span>
                );
              }

              if (!showTailIcon) {
                return null;
              }

              if (item.tailIcon) {
                return item.tailIcon;
              }

              return (
                <span
                  aria-hidden="true"
                  style={{
                    width: variant === 'base' ? spacing.scale['16'] : spacing.scale['20'],
                    height: variant === 'base' ? spacing.scale['16'] : spacing.scale['20'],
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {variant === 'base' ? (
                    <IconArrowRightSLine
                      aria-hidden
                      style={{
                        width: '100%',
                        height: '100%',
                        display: 'block',
                        color: colors.semantic.theme.icon.base.primary,
                        opacity: isDisabled ? 0.4 : 1,
                      }}
                    />
                  ) : (
                    <IconSettingsLine
                      aria-hidden
                      style={{
                        width: '100%',
                        height: '100%',
                        display: 'block',
                        color: colors.semantic.theme.icon.base.primary,
                        opacity: isDisabled ? 0.4 : 1,
                      }}
                    />
                  )}
                </span>
              );
            })();

            const badgeElement = showBadge ? (
              <span
                aria-hidden="true"
                style={{
                  padding: spacing.scale['2'],
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    paddingInline: spacing.scale['2'],
                    paddingBlock: spacing.scale['0'],
                    borderStyle: 'solid',
                    borderWidth: border.width['1'],
                    borderColor: colors.semantic.theme.background.button.tertiaryHover,
                    borderRadius: radius.scale.xs,
                    backgroundColor: variant === 'select' ? palette.blue['2'] : colors.semantic.theme.background.surface.default,
                  }}
                >
                  <span
                    style={{
                      ...toTypographyStyle(typography.scale.captionM.medium),
                      color: variant === 'select' ? palette.blue['11'] : textBase.secondary,
                      paddingInline: spacing.scale['2'],
                    }}
                  >
                    {item.badgeLabel}
                  </span>
                </span>
              </span>
            ) : null;

            const toggleElement = showToggle ? (
              <span
                aria-hidden="true"
                style={{
                  padding: spacing.scale['2'],
                  display: 'inline-flex',
                  alignItems: 'center',
                }}
              >
                <span
                  style={{
                    width: spacing.scale['28'],
                    height: spacing.scale['16'],
                    borderRadius: radius.scale.full,
                    paddingInline: spacing.scale['2'],
                    paddingBlock: spacing.scale['2'],
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: item.toggleActive ? 'flex-end' : 'flex-start',
                    backgroundColor: isDisabled
                      ? colors.semantic.theme.background.surface.neutralSubtle
                      : item.toggleActive
                        ? palette.green[visualState === 'hover' ? '9' : '8']
                        : palette.gray['5'],
                    boxSizing: 'border-box',
                  }}
                >
                  <span
                    style={{
                      width: spacing.scale['12'],
                      height: spacing.scale['12'],
                      borderRadius: radius.scale.full,
                      backgroundColor: isDisabled ? palette.gray['4'] : colors.semantic.theme.background.surface.default,
                      boxShadow: 'none',
                    }}
                  />
                </span>
              </span>
            ) : null;

            const multipleSelectPrefix = variant === 'select' && selectMode === 'multiple' ? (
              <span
                aria-hidden="true"
                style={{
                  padding: spacing.scale['2'],
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  pointerEvents: 'none',
                }}
              >
                <CheckboxMark checked={isSelected} state={visualState} />
              </span>
            ) : null;

            return (
              <button
                key={item.id}
                type="button"
                role={showToggle ? 'menuitemcheckbox' : optionRole}
                aria-checked={showToggle ? Boolean(item.toggleActive) : undefined}
                // The arrow keys move between items; Tab leaves the menu.
                tabIndex={-1}
                aria-selected={variant === 'select' && !showToggle ? isSelected : undefined}
                disabled={isDisabled}
                onMouseEnter={() => setHoveredItemId(item.id)}
                onMouseLeave={() => setHoveredItemId((prev) => (prev === item.id ? null : prev))}
                onFocus={() => setFocusedItemId(item.id)}
                onBlur={() => setFocusedItemId((prev) => (prev === item.id ? null : prev))}
                onClick={() => handleItemSelection(item, isDisabled)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    handleItemSelection(item, isDisabled);
                  }
                }}
                style={{
                  width: '100%',
                  minHeight: rowHeight,
                  display: 'flex',
                  alignItems: 'center',
                  gap: spacing.scale['4'],
                  paddingInline: spacing.scale['6'],
                  paddingBlock: spacing.scale['2'],
                  borderStyle: 'solid',
                  borderWidth: border.width['0'],
                  borderColor: palette.base.transparent,
                  backgroundColor: palette.base.transparent,
                  textAlign: 'left',
                  cursor: isDisabled ? 'not-allowed' : 'pointer',
                  boxSizing: 'border-box',
                }}
              >
                <span
                  style={{
                    width: '100%',
                    minHeight: variant === 'extended' ? spacing.scale['48'] : spacing.scale['32'],
                    display: 'flex',
                    alignItems: variant === 'extended' ? 'flex-start' : 'center',
                    gap: spacing.scale['4'],
                    padding: spacing.scale['6'],
                    borderRadius: radius.scale.sm,
                    borderStyle: 'solid',
                    borderWidth: visualState === 'focus' ? border.width['1'] : border.width['0'],
                    borderColor: wrapBorderColor,
                    backgroundColor: overlayBackground,
                    boxShadow: wrapBoxShadow,
                    boxSizing: 'border-box',
                  }}
                >
                  {multipleSelectPrefix}
                  {leadIconElement}

                  <span
                    style={{
                      flex: 1,
                      minWidth: spacing.scale['0'],
                      display: 'flex',
                      flexDirection: variant === 'extended' ? 'column' : 'row',
                      alignItems: variant === 'extended' ? 'flex-start' : 'center',
                      gap: spacing.scale['4'],
                      paddingInline: spacing.scale['4'],
                      paddingBlock: spacing.scale['0'],
                    }}
                  >
                    <span
                      style={{
                        ...toTypographyStyle(labelTypography),
                        color: labelColor,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {item.label}
                    </span>

                    {variant === 'extended' && item.caption ? (
                      <span
                        style={{
                          ...toTypographyStyle(supportTypography),
                          color: subTextColor,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.caption}
                      </span>
                    ) : null}

                    {variant === 'select' && item.supportText ? (
                      <span
                        style={{
                          ...toTypographyStyle(supportTypography),
                          color: subTextColor,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.supportText}
                      </span>
                    ) : null}

                    {variant === 'base' && item.caption ? (
                      <span
                        style={{
                          ...toTypographyStyle(supportTypography),
                          color: subTextColor,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {item.caption}
                      </span>
                    ) : null}

                    {badgeElement}
                  </span>

                  {toggleElement}
                  {tailElement}
                </span>
              </button>
            );
          })}

          {showScrollbar ? (
            <span
              aria-hidden="true"
              style={{
                position: 'absolute',
                right: -border.width['1'],
                top: -border.width['1'],
                bottom: -border.width['1'],
                width: spacing.scale['16'],
                overflow: 'hidden',
              }}
            >
              <span
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: spacing.scale['6'],
                  width: spacing.scale['4'],
                  height: spacing.scale['112'],
                  borderRadius: radius.scale.full,
                  backgroundColor: colors.semantic.theme.background.surface.neutralSubtle,
                  transform: 'translateX(-50%)',
                }}
              />
            </span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
});
