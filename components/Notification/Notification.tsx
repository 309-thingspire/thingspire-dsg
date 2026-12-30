import React from 'react';

import { border, colors, radius, shadows, spacing, typography } from '../../style-tokens';
import { Button } from '../Button/Button';
import { IconCloseFill, IconErrorWarningFill } from '../icons';

import type { NotificationProps, NotificationSize, NotificationStatus } from './Notification.types';

type TypographyToken = {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
};

type SizeConfig = {
  containerGap: number;
  containerPadding: number;
  alignItems: 'flex-start' | 'center';
  bodyGap: number;
  textGap: number;
  truncateTitle: boolean;
};

const palette = colors.primitive.palette;
const theme = colors.semantic.theme;
const ICON_SIZE = spacing.scale['20'];

const SIZE_CONFIG: Record<NotificationSize, SizeConfig> = {
  md: {
    containerGap: spacing.scale['12'],
    containerPadding: spacing.scale['16'],
    alignItems: 'flex-start',
    bodyGap: spacing.scale['12'],
    textGap: spacing.scale['4'],
    truncateTitle: false,
  },
  sm: {
    containerGap: spacing.scale['8'],
    containerPadding: spacing.scale['12'],
    alignItems: 'center',
    bodyGap: spacing.scale['0'],
    textGap: spacing.scale['0'],
    truncateTitle: true,
  },
};

const STATUS_ICON_COLOR_MAP: Record<NotificationStatus, string> = {
  info: theme.icon.status.info,
  warning: theme.icon.status.warning,
  destructive: theme.icon.status.destructive,
  success: theme.icon.status.success,
};

function IconSlot({ color, children }: { color: string; children: React.ReactNode }) {
  return (
    <span
      aria-hidden="true"
      style={{
        width: ICON_SIZE,
        height: ICON_SIZE,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: ICON_SIZE,
        lineHeight: 1,
        color,
      }}
    >
      {children}
    </span>
  );
}

function toTypographyStyle(token: TypographyToken) {
  return {
    fontFamily: token.fontFamily,
    fontSize: token.fontSize,
    fontWeight: token.fontWeight,
    lineHeight: `${token.lineHeight}px`,
    letterSpacing: `${token.letterSpacing}px`,
  };
}

function hasContent(node: React.ReactNode): boolean {
  if (node === undefined || node === null || node === false) {
    return false;
  }

  return typeof node !== 'string' || node.trim().length > 0;
}

function resolveLiveRole(status: NotificationStatus): 'alert' | 'status' {
  if (status === 'warning' || status === 'destructive') {
    return 'alert';
  }

  return 'status';
}

export function Notification({
  size = 'md',
  status = 'info',
  title,
  description,
  floating = true,
  truncateTitle,
  showLeadIcon = true,
  showActions = true,
  leadIcon,
  tailIcon,
  primaryAction,
  secondaryAction,
  primaryActionLabel,
  secondaryActionLabel,
  dismissAriaLabel = 'Dismiss notification',
  onPrimaryActionClick,
  onSecondaryActionClick,
  onDismiss,
  showTailIcon = Boolean(tailIcon || onDismiss),
  className,
  style,
  ...props
}: NotificationProps) {
  const sizeConfig = SIZE_CONFIG[size];
  const role = resolveLiveRole(status);

  const truncate = truncateTitle ?? sizeConfig.truncateTitle;
  const shouldRenderDescription = size === 'md' && hasContent(description);
  const hasPrimaryAction = hasContent(primaryAction ?? primaryActionLabel);
  const hasSecondaryAction = hasContent(secondaryAction ?? secondaryActionLabel);
  const shouldRenderActions = size === 'md' && showActions && (hasPrimaryAction || hasSecondaryAction);
  // sm has no action row in Figma. A custom action node passed to sm sits at the end of the line
  // (e.g. a shortcut button on a one-line notice); the placeholder buttons are never drawn there.
  const shouldRenderInlineActions =
    size === 'sm' && showActions && (hasContent(primaryAction) || hasContent(secondaryAction));

  const defaultLeadIcon = (
    <IconSlot color={STATUS_ICON_COLOR_MAP[status]}>
      <IconErrorWarningFill />
    </IconSlot>
  );
  const defaultTailIcon = (
    <IconSlot color={theme.icon.base.secondary}>
      <IconCloseFill />
    </IconSlot>
  );

  return (
    <div
      {...props}
      className={className}
      role={role}
      aria-live={role === 'alert' ? 'assertive' : 'polite'}
      aria-atomic="true"
      style={{
        width: floating ? spacing.scale['400'] : '100%',
        maxWidth: '100%',
        display: 'flex',
        alignItems: sizeConfig.alignItems,
        gap: sizeConfig.containerGap,
        padding: sizeConfig.containerPadding,
        borderStyle: 'solid',
        borderWidth: border.width['1'],
        borderColor: theme.border.base.neutral,
        borderRadius: radius.scale.xl,
        backgroundColor: theme.background.surface.default,
        boxShadow: floating ? shadows.tooltip.sm.css : 'none',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {showLeadIcon ? (
        <span
          aria-hidden="true"
          style={{
            display: 'inline-flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            paddingBlock: spacing.scale['2'],
            flexShrink: spacing.scale['0'],
          }}
        >
          {leadIcon ?? defaultLeadIcon}
        </span>
      ) : null}

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: sizeConfig.bodyGap,
          flex: '1 0 0',
          minWidth: spacing.scale['0'],
        }}
      >
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'flex-start',
            gap: sizeConfig.textGap,
          }}
        >
          <p
            style={{
              margin: spacing.scale['0'],
              width: '100%',
              color: theme.text.base.primary,
              overflow: truncate ? 'hidden' : 'visible',
              textOverflow: truncate ? 'ellipsis' : 'clip',
              whiteSpace: truncate ? 'nowrap' : 'normal',
              ...toTypographyStyle(typography.scale.bodyS.medium),
            }}
          >
            {title}
          </p>

          {shouldRenderDescription ? (
            <p
              style={{
                margin: spacing.scale['0'],
                width: '100%',
                color: theme.text.base.secondary,
                ...toTypographyStyle(typography.scale.captionL.regular),
              }}
            >
              {description}
            </p>
          ) : null}
        </div>

        {shouldRenderActions ? (
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'flex-start',
              gap: spacing.scale['8'],
            }}
          >
            {hasPrimaryAction ? primaryAction ?? (
              <Button
                variant="primary"
                size="xs"
                htmlType="button"
                onClick={onPrimaryActionClick}
              >
                {primaryActionLabel}
              </Button>
            ) : null}

            {hasSecondaryAction ? secondaryAction ?? (
              <Button
                variant="secondary"
                size="xs"
                htmlType="button"
                onClick={onSecondaryActionClick}
              >
                {secondaryActionLabel}
              </Button>
            ) : null}
          </div>
        ) : null}
      </div>

      {shouldRenderInlineActions ? (
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: spacing.scale['8'],
            flexShrink: spacing.scale['0'],
          }}
        >
          {hasContent(primaryAction) ? primaryAction : null}
          {hasContent(secondaryAction) ? secondaryAction : null}
        </div>
      ) : null}

      {showTailIcon ? (
        onDismiss ? (
          <button
            type="button"
            aria-label={dismissAriaLabel}
            onClick={onDismiss}
            style={{
              width: spacing.scale['20'],
              height: spacing.scale['20'],
              padding: spacing.scale['0'],
              borderStyle: 'solid',
              borderWidth: border.width['0'],
              borderColor: palette.base.transparent,
              borderRadius: radius.scale.xs,
              backgroundColor: palette.base.transparent,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: spacing.scale['0'],
              cursor: 'pointer',
            }}
          >
            {tailIcon ?? defaultTailIcon}
          </button>
        ) : (
          <span
            aria-hidden="true"
            style={{
              width: spacing.scale['20'],
              height: spacing.scale['20'],
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: spacing.scale['0'],
            }}
          >
            {tailIcon ?? defaultTailIcon}
          </span>
        )
      ) : null}
    </div>
  );
}
