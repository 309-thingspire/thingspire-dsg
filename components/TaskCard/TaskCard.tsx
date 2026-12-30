import React, { useState } from 'react';

import { border, colors, radius, spacing, typography } from '../../style-tokens';

import type { TaskCardProps, TaskCardState } from './TaskCard.types';

type TypographyToken = {
  fontFamily: string;
  fontSize: number;
  fontWeight: number;
  lineHeight: number;
  letterSpacing: number;
};

const textTokens = colors.semantic.theme.text.base;

function getTypographyStyle(token: TypographyToken) {
  return {
    fontFamily: token.fontFamily,
    fontSize: token.fontSize,
    fontWeight: token.fontWeight,
    lineHeight: `${token.lineHeight}px`,
    letterSpacing: `${token.letterSpacing}px`,
  };
}

function resolveState(forcedState: TaskCardState | undefined, hovered: boolean, interactive: boolean): TaskCardState {
  if (forcedState) {
    return forcedState;
  }

  if (interactive && hovered) {
    return 'hover';
  }

  return 'default';
}

function Badge({ label }: { label: string }) {
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        paddingInline: spacing.scale['4'],
        paddingBlock: spacing.scale['2'],
        borderRadius: radius.scale.md,
        backgroundColor: colors.semantic.theme.background.surface.neutralSubtle,
      }}
    >
      <span
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          paddingInline: spacing.scale['4'],
          paddingBlock: spacing.scale['0'],
          color: textTokens.secondary,
          ...getTypographyStyle(typography.scale.captionL.medium),
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
}

export function TaskCard({
  state,
  interactive = true,
  headline,
  description,
  caption,
  tags = [],
  onClick,
  className,
  style,
  onMouseEnter,
  onMouseLeave,
  onKeyDown,
  ...props
}: TaskCardProps) {
  const [hovered, setHovered] = useState(false);

  const resolvedState = resolveState(state, hovered, interactive);
  const isInteractive = Boolean(onClick) || interactive;

  const handleKeyDown: React.KeyboardEventHandler<HTMLElement> = (event) => {
    if (!onClick) {
      onKeyDown?.(event);
      return;
    }

    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onClick();
    }

    onKeyDown?.(event);
  };

  return (
    <article
      className={className}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={handleKeyDown}
      onMouseEnter={(event) => {
        if (!state && interactive) {
          setHovered(true);
        }
        onMouseEnter?.(event);
      }}
      onMouseLeave={(event) => {
        if (!state && interactive) {
          setHovered(false);
        }
        onMouseLeave?.(event);
      }}
      style={{
        width: spacing.scale['400'],
        maxWidth: '100%',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        gap: spacing.scale['12'],
        padding: spacing.scale['16'],
        borderStyle: 'solid',
        borderWidth: border.width['1'],
        borderColor: colors.semantic.theme.border.action.normal,
        borderRadius: radius.scale.lg,
        backgroundColor: resolvedState === 'hover' ? colors.semantic.theme.background.surface.neutral : colors.semantic.theme.background.surface.default,
        boxShadow: 'none',
        boxSizing: 'border-box',
        cursor: isInteractive ? 'pointer' : 'default',
        ...style,
      }}
      {...props}
    >
      <div
        style={{
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'flex-start',
          gap: spacing.scale['4'],
        }}
      >
        {headline ? (
          <h3
            style={{
              margin: spacing.scale['0'],
              width: '100%',
              color: textTokens.primary,
              ...getTypographyStyle(typography.scale.bodyS.medium),
            }}
          >
            {headline}
          </h3>
        ) : null}

        {description ? (
          <p
            style={{
              margin: spacing.scale['0'],
              width: '100%',
              color: textTokens.secondary,
              ...getTypographyStyle(typography.scale.captionL.regular),
            }}
          >
            {description}
          </p>
        ) : null}

        {caption ? (
          <p
            style={{
              margin: spacing.scale['0'],
              width: '100%',
              color: textTokens.secondary,
              ...getTypographyStyle(typography.scale.captionM.medium),
            }}
          >
            {caption}
          </p>
        ) : null}
      </div>

      {tags.length > 0 ? (
        <div
          style={{
            width: '100%',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-start',
            gap: spacing.scale['8'],
          }}
        >
          {tags.map((tag) => (
            <Badge key={tag} label={tag} />
          ))}
        </div>
      ) : null}
    </article>
  );
}
