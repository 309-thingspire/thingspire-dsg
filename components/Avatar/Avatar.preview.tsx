import React, { useMemo, useState } from 'react';

import { border, colors, radius, spacing, typography } from '../../style-tokens';

import { Avatar } from './Avatar';
import {
  AVATAR_SIZE_OPTIONS,
  AVATAR_THEME_OPTIONS,
  AVATAR_TONE_COLOR_OPTIONS,
  AVATAR_TYPE_OPTIONS,
} from './Avatar.types';

import type { AvatarProps, AvatarSize, AvatarTheme, AvatarToneColor, AvatarType } from './Avatar.types';

const palette = colors.primitive.palette;

function createPreviewSvgDataUrl(primary: string, secondary: string, accent: string): string {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 128 128">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="${primary}" />
          <stop offset="100%" stop-color="${secondary}" />
        </linearGradient>
      </defs>
      <rect width="128" height="128" fill="url(#g)" />
      <circle cx="64" cy="48" r="22" fill="${accent}" />
      <path d="M24 118c6-27 23-40 40-40s34 13 40 40" fill="${accent}" />
    </svg>
  `;

  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

const USERPIC_SRC = createPreviewSvgDataUrl(palette.blue['3'], palette.purple['3'], palette.base.white);
const EMPTY_SRC = createPreviewSvgDataUrl(palette.blue['1'], palette.gray['1'], palette.blue['2']);

const MEDIA_TYPES: AvatarType[] = ['userpic', 'empty'];
const NON_MEDIA_TYPES: AvatarType[] = ['initials', 'icon'];

export default function AvatarPreviewPage() {
  const [type, setType] = useState<AvatarType>('initials');
  const [size, setSize] = useState<AvatarSize>('lg');
  const [theme, setTheme] = useState<AvatarTheme>('subtle');
  const [color, setColor] = useState<AvatarToneColor>('grey');
  const [showStatus, setShowStatus] = useState(true);
  const [showNotification, setShowNotification] = useState(true);
  const [decorative, setDecorative] = useState(false);
  const [includeMediaSrc, setIncludeMediaSrc] = useState(true);
  const [initials, setInitials] = useState('B');

  const isMediaType = MEDIA_TYPES.includes(type);
  const isNonMediaType = NON_MEDIA_TYPES.includes(type);

  const mediaSrc = useMemo(() => {
    if (!includeMediaSrc) {
      return undefined;
    }

    if (type === 'userpic') {
      return USERPIC_SRC;
    }

    if (type === 'empty') {
      return EMPTY_SRC;
    }

    return undefined;
  }, [includeMediaSrc, type]);

  // AvatarProps is a union keyed on `type`, so build the variant-specific half here.
  const variantProps = useMemo<AvatarProps>(() => {
    if (type === 'initials') {
      return { type, theme, color, initials };
    }

    if (type === 'icon') {
      return { type, theme, color };
    }

    if (type === 'empty') {
      return { type, src: mediaSrc };
    }

    return { type: 'userpic', src: mediaSrc };
  }, [type, theme, color, initials, mediaSrc]);

  return (
    <main
      style={{
        minHeight: spacing.scale['844'],
        padding: spacing.scale['24'],
        backgroundColor: colors.semantic.theme.background.surface.default,
        color: colors.semantic.theme.text.base.primary,
        fontFamily: typography.scale.bodyM.medium.fontFamily,
      }}
    >
      <section style={{ display: 'grid', gap: spacing.scale['16'] }}>
        <header>
          <h1 style={{ margin: spacing.scale['0'] }}>Avatar Preview</h1>
        </header>

        <section
          style={{
            borderStyle: 'solid',
            borderWidth: border.width['1'],
            borderColor: colors.semantic.theme.border.base.neutral,
            borderRadius: radius.scale.xl,
            backgroundColor: colors.semantic.theme.background.surface.neutral,
            padding: spacing.scale['16'],
            display: 'grid',
            gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${spacing.scale['224']}px), 1fr))`,
            gap: spacing.scale['12'],
          }}
        >
          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Type</span>
            <select value={type} onChange={(event) => setType(event.target.value as AvatarType)}>
              {AVATAR_TYPE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Size</span>
            <select value={size} onChange={(event) => setSize(event.target.value as AvatarSize)}>
              {AVATAR_SIZE_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Theme</span>
            <select
              value={theme}
              onChange={(event) => setTheme(event.target.value as AvatarTheme)}
              disabled={!isNonMediaType}
            >
              {AVATAR_THEME_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Color</span>
            <select
              value={color}
              onChange={(event) => setColor(event.target.value as AvatarToneColor)}
              disabled={!isNonMediaType}
            >
              {AVATAR_TONE_COLOR_OPTIONS.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Initials</span>
            <input
              value={initials}
              maxLength={spacing.scale['2']}
              onChange={(event) => setInitials(event.target.value)}
              disabled={type !== 'initials'}
            />
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Media Source</span>
            <select
              value={includeMediaSrc ? 'include' : 'exclude'}
              onChange={(event) => setIncludeMediaSrc(event.target.value === 'include')}
              disabled={!isMediaType}
            >
              <option value="include">include</option>
              <option value="exclude">exclude</option>
            </select>
          </label>

          <label>
            <input type="checkbox" checked={showStatus} onChange={(event) => setShowStatus(event.target.checked)} /> Show Status
          </label>
          <label>
            <input
              type="checkbox"
              checked={showNotification}
              onChange={(event) => setShowNotification(event.target.checked)}
            />{' '}
            Show Notification
          </label>
          <label>
            <input type="checkbox" checked={decorative} onChange={(event) => setDecorative(event.target.checked)} /> Decorative
          </label>
        </section>

        <section
          style={{
            borderStyle: 'solid',
            borderWidth: border.width['1'],
            borderColor: colors.semantic.theme.border.base.neutral,
            borderRadius: radius.scale.xl,
            backgroundColor: colors.semantic.theme.background.surface.neutral,
            padding: spacing.scale['16'],
            display: 'grid',
            gap: spacing.scale['12'],
            justifyItems: 'center',
          }}
        >
          <strong>Selected Variant</strong>
          {/* Not a <div>: the docs site clears backgrounds on `main > section > section > div (> div)`. */}
          <figure style={{ margin: spacing.scale['0'], display: 'flex', justifyContent: 'center' }}>
            <Avatar
              {...variantProps}
              size={size}
              showStatus={showStatus}
              showNotification={showNotification}
              decorative={decorative}
              ariaLabel="Preview avatar"
            />
          </figure>
        </section>

        <section
          style={{
            borderStyle: 'solid',
            borderWidth: border.width['1'],
            borderColor: colors.semantic.theme.border.base.neutral,
            borderRadius: radius.scale.xl,
            backgroundColor: colors.semantic.theme.background.surface.neutral,
            padding: spacing.scale['16'],
            display: 'grid',
            gap: spacing.scale['12'],
          }}
        >
          <strong>Size Matrix</strong>
          <div
            style={{
              display: 'grid',
              // Min column = the 2xl avatar (64px), so sizes wrap onto more rows instead of overflowing.
              gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${spacing.scale['64']}px), 1fr))`,
              gap: spacing.scale['12'],
              alignItems: 'end',
            }}
          >
            {AVATAR_SIZE_OPTIONS.map((option) => (
              <div
                key={option}
                style={{
                  display: 'grid',
                  gap: spacing.scale['8'],
                  justifyItems: 'center',
                }}
              >
                <Avatar
                  {...variantProps}
                  size={option}
                  showStatus={showStatus}
                  showNotification={showNotification}
                />
                <span
                  style={{
                    fontFamily: typography.scale.captionM.medium.fontFamily,
                    fontSize: typography.scale.captionM.medium.fontSize,
                    lineHeight: `${typography.scale.captionM.medium.lineHeight}px`,
                    letterSpacing: `${typography.scale.captionM.medium.letterSpacing}px`,
                    color: colors.semantic.theme.text.base.secondary,
                  }}
                >
                  {option}
                </span>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
