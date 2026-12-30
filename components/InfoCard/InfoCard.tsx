import React from 'react';

import { colors, radius, spacing, typography } from '../../style-tokens';
import { Button } from '../Button/Button';
import { IconAlertLine, IconCloseLine } from '../icons';
import { ProgressBar } from '../ProgressBar/ProgressBar';

import type { InfoCardProps } from './InfoCard.types';

const palette = colors.primitive.palette;

const SIDEBAR_WIDTH = spacing.primitive['256'] + spacing.scale['24'];
const PROGRESS_BAR_WIDTH = spacing.primitive['224'] + spacing.scale['24'];

const labelTypography = typography.scale.captionL.medium;
const captionTypography = typography.scale.captionL.regular;

const labelTextStyle: React.CSSProperties = {
  fontFamily: labelTypography.fontFamily,
  fontSize: labelTypography.fontSize,
  fontWeight: labelTypography.fontWeight,
  lineHeight: `${labelTypography.lineHeight}px`,
  letterSpacing: `${labelTypography.letterSpacing}px`,
  color: colors.semantic.theme.text.base.primary,
  margin: 0,
};

const captionTextStyle: React.CSSProperties = {
  fontFamily: captionTypography.fontFamily,
  fontSize: captionTypography.fontSize,
  fontWeight: captionTypography.fontWeight,
  lineHeight: `${captionTypography.lineHeight}px`,
  letterSpacing: `${captionTypography.letterSpacing}px`,
  color: colors.semantic.theme.text.base.secondary,
  margin: 0,
};

export function InfoCard({
  type = 'lg',
  label,
  caption,
  leadIcon,
  primaryButtonLabel,
  secondaryButtonLabel,
  progressLabel,
  progressState,
  progressValue = 0,
  className,
  style,
  onPrimaryClick,
  onSecondaryClick,
  onClose,
  showCloseButton = Boolean(onClose),
}: InfoCardProps) {
  const isLg = type === 'lg';
  const surfaceColor = isLg ? colors.semantic.theme.background.surface.warning : colors.semantic.theme.background.surface.success;

  return (
    <div
      className={className}
      style={{
        width: SIDEBAR_WIDTH,
        maxWidth: '100%',
        boxSizing: 'border-box',
        // Inset on all 4 sides — the colored card (orange-1 / green-1)
        // is intended to breathe inside its sidebar slot; sibling rows
        // (Cells, User) are deliberately edge-to-edge by contrast.
        padding: spacing.scale['16'],
        display: 'flex',
        flexDirection: 'column',
        ...style,
      }}
    >
      <div
        style={{
          position: 'relative',
          width: '100%',
          boxSizing: 'border-box',
          // Longhands only: mixing `padding` with `paddingTop: undefined` makes
          // React clear the top/bottom padding it had just set.
          paddingTop: isLg ? spacing.scale['16'] : spacing.scale['12'],
          paddingBottom: spacing.scale['16'],
          paddingInline: spacing.scale['16'],
          backgroundColor: surfaceColor,
          borderRadius: radius.scale.lg,
          display: 'flex',
          flexDirection: 'column',
          gap: isLg ? spacing.scale['12'] : spacing.scale['16'],
        }}
      >
        {isLg ? (
          <>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: spacing.scale['6'],
                paddingBottom: spacing.scale['4'],
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: spacing.scale['6'],
                  paddingRight: spacing.scale['36'],
                }}
              >
                <span
                  aria-hidden="true"
                  style={{
                    display: 'inline-flex',
                    paddingBlock: spacing.scale['2'],
                    flexShrink: 0,
                    color: colors.semantic.theme.text.status.warning,
                  }}
                >
                  {leadIcon ?? (
                    <IconAlertLine
                      aria-hidden
                      style={{ width: spacing.scale['16'], height: spacing.scale['16'], display: 'block' }}
                    />
                  )}
                </span>
                <p style={{ ...labelTextStyle, flex: '1 0 0', minWidth: 0 }}>{label}</p>
              </div>
              {caption ? <p style={captionTextStyle}>{caption}</p> : null}
            </div>

            {primaryButtonLabel ? (
              <Button
                variant="secondary"
                size="sm"
                shape="rounded"
                fullWidth
                onClick={onPrimaryClick}
                style={{ borderRadius: radius.scale.lg }}
              >
                {primaryButtonLabel}
              </Button>
            ) : null}

            {secondaryButtonLabel ? (
              <Button
                variant="ghost"
                size="sm"
                shape="rounded"
                fullWidth
                onClick={onSecondaryClick}
                style={{ borderRadius: radius.scale.lg }}
              >
                {secondaryButtonLabel}
              </Button>
            ) : null}

            {showCloseButton ? (
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                style={{
                  position: 'absolute',
                  top: spacing.scale['12'],
                  right: spacing.scale['12'],
                  width: spacing.scale['16'],
                  height: spacing.scale['16'],
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  cursor: 'pointer',
                  color: colors.semantic.theme.text.base.secondary,
                }}
              >
                <IconCloseLine
                  aria-hidden
                  style={{ width: spacing.scale['16'], height: spacing.scale['16'], display: 'block' }}
                />
              </button>
            ) : null}
          </>
        ) : (
          <>
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: spacing.scale['8'],
                width: '100%',
              }}
            >
              <ProgressBar
                direction="vertical"
                target="default"
                size="md"
                color="green"
                progressValue={progressValue}
                label={progressLabel}
                showLabel
                showOptionalLabel={false}
                showProgressState
                showTailIcon={false}
                showHelper={false}
                valueText={progressState}
                width={PROGRESS_BAR_WIDTH}
                style={{ width: '100%' }}
              />
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: spacing.scale['8'],
                width: '100%',
              }}
            >
              {primaryButtonLabel ? (
                <Button
                  variant="secondary"
                  size="sm"
                  shape="rounded"
                  fullWidth
                  onClick={onPrimaryClick}
                  style={{ borderRadius: radius.scale.lg }}
                >
                  {primaryButtonLabel}
                </Button>
              ) : null}
              {secondaryButtonLabel ? (
                <Button
                  variant="secondary"
                  size="sm"
                  shape="rounded"
                  fullWidth
                  onClick={onSecondaryClick}
                  style={{ borderRadius: radius.scale.lg }}
                >
                  {secondaryButtonLabel}
                </Button>
              ) : null}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default InfoCard;
