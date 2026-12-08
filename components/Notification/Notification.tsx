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

function resolveLiveRole(status: NotificationStatus): 'alert' | 'status' {
  if (status === 'warning' || status === 'destructive') {
    return 'alert';
  }

  return 'status';
}

export function Notification({
  size = 'md',
  status = 'info',
  title = 'Title',
  description = 'Description',
  showLeadIcon = true,
  showTailIcon = true,
  showActions = true,
  leadIcon,
  tailIcon,
  primaryAction,
  secondaryAction,
  primaryActionLabel = 'Button',
  secondaryActionLabel = 'Button',
  dismissAriaLabel = 'Dismiss notification',
  onPrimaryActionClick,
  onSecondaryActionClick,
  onDismiss,
  className,
  style,
  ...props
}: NotificationProps) {
  const sizeConfig = SIZE_CONFIG[size];
  const role = resolveLiveRole(status);

  const shouldRenderDescription = size === 'md' && description.trim().length > 0;
  const shouldRenderActions = size === 'md' && showActions;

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
        width: spacing.scale['400'],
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
        boxShadow: shadows.tooltip.sm.css,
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
              overflow: sizeConfig.truncateTitle ? 'hidden' : 'visible',
              textOverflow: sizeConfig.truncateTitle ? 'ellipsis' : 'clip',
              whiteSpace: sizeConfig.truncateTitle ? 'nowrap' : 'normal',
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
            {primaryAction ?? (
              <Button
                variant="primary"
                size="xs"
                htmlType="button"
                onClick={onPrimaryActionClick}
              >
                {primaryActionLabel}
              </Button>
            )}

            {secondaryAction ?? (
              <Button
                variant="secondary"
                size="xs"
                htmlType="button"
                onClick={onSecondaryActionClick}
              >
                {secondaryActionLabel}
              </Button>
            )}
          </div>
        ) : null}
      </div>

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
