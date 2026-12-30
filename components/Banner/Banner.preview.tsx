import React, { useState } from 'react';

import { border, colors, radius, spacing, typography } from '../../style-tokens';

import { Banner } from './Banner';
import type { BannerDirection, BannerState } from './Banner.types';

// Content for the showcase; the component itself shows nothing it was not given.
const SAMPLE = {
  badgeLabel: 'Badge',
  headline: 'Medium length headline',
  description: 'Design better and spend less time without restricting creative freedom.',
};

const DIRECTIONS: BannerDirection[] = ['horizontal', 'vertical'];
const STATES: Array<'auto' | BannerState> = ['auto', 'default', 'hover'];

const textTokens = colors.semantic.theme.text.base;

function toTitle(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default function BannerPreviewPage() {
  const [direction, setDirection] = useState<BannerDirection>('horizontal');
  const [state, setState] = useState<'auto' | BannerState>('auto');
  const [interactive, setInteractive] = useState(true);
  const [showBadge, setShowBadge] = useState(true);

  return (
    <main
      style={{
        minHeight: spacing.scale['844'],
        backgroundColor: colors.semantic.theme.background.surface.default,
        color: textTokens.primary,
        padding: spacing.scale['24'],
        fontFamily: typography.scale.bodyM.medium.fontFamily,
      }}
    >
      <section
        style={{
          maxWidth: spacing.scale['1024'],
          marginInline: 'auto',
          display: 'grid',
          gap: spacing.scale['24'],
        }}
      >
        <header style={{ display: 'grid', gap: spacing.scale['8'] }}>
          <h1
            style={{
              margin: spacing.scale['0'],
              fontFamily: typography.scale.h3.bold.fontFamily,
              fontSize: typography.scale.h3.bold.fontSize,
              fontWeight: typography.scale.h3.bold.fontWeight,
              lineHeight: `${typography.scale.h3.bold.lineHeight}px`,
              letterSpacing: `${typography.scale.h3.bold.letterSpacing}px`,
            }}
          >
            Banner Preview
          </h1>
          <p
            style={{
              margin: spacing.scale['0'],
              color: textTokens.secondary,
              fontFamily: typography.scale.bodyS.regular.fontFamily,
              fontSize: typography.scale.bodyS.regular.fontSize,
              fontWeight: typography.scale.bodyS.regular.fontWeight,
              lineHeight: `${typography.scale.bodyS.regular.lineHeight}px`,
              letterSpacing: `${typography.scale.bodyS.regular.letterSpacing}px`,
            }}
          >
            Direction(가로/세로) + State(Default/Hover) 변형 검증
          </p>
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
            <span>Direction</span>
            <select
              value={direction}
              onChange={(event) => setDirection(event.target.value as BannerDirection)}
              style={{
                minHeight: spacing.scale['40'],
                borderStyle: 'solid',
                borderWidth: border.width['1'],
                borderColor: colors.semantic.theme.border.base.neutral,
                borderRadius: radius.scale.md,
                paddingInline: spacing.scale['12'],
                backgroundColor: colors.semantic.theme.background.surface.default,
                color: textTokens.primary,
              }}
            >
              {DIRECTIONS.map((item) => (
                <option key={item} value={item}>
                  {toTitle(item)}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>State</span>
            <select
              value={state}
              onChange={(event) => setState(event.target.value as 'auto' | BannerState)}
              style={{
                minHeight: spacing.scale['40'],
                borderStyle: 'solid',
                borderWidth: border.width['1'],
                borderColor: colors.semantic.theme.border.base.neutral,
                borderRadius: radius.scale.md,
                paddingInline: spacing.scale['12'],
                backgroundColor: colors.semantic.theme.background.surface.default,
                color: textTokens.primary,
              }}
            >
              {STATES.map((item) => (
                <option key={item} value={item}>
                  {toTitle(item)}
                </option>
              ))}
            </select>
          </label>

          <label
            style={{
              minHeight: spacing.scale['40'],
              borderStyle: 'solid',
              borderWidth: border.width['1'],
              borderColor: colors.semantic.theme.border.base.neutral,
              borderRadius: radius.scale.md,
              paddingInline: spacing.scale['12'],
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: spacing.scale['8'],
              backgroundColor: colors.semantic.theme.background.surface.default,
            }}
          >
            <span>Interactive</span>
            <input type="checkbox" checked={interactive} onChange={(event) => setInteractive(event.target.checked)} />
          </label>

          <label
            style={{
              minHeight: spacing.scale['40'],
              borderStyle: 'solid',
              borderWidth: border.width['1'],
              borderColor: colors.semantic.theme.border.base.neutral,
              borderRadius: radius.scale.md,
              paddingInline: spacing.scale['12'],
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: spacing.scale['8'],
              backgroundColor: colors.semantic.theme.background.surface.default,
            }}
          >
            <span>Badge</span>
            <input type="checkbox" checked={showBadge} onChange={(event) => setShowBadge(event.target.checked)} />
          </label>
        </section>

        <section
          style={{
            borderStyle: 'solid',
            borderWidth: border.width['1'],
            borderColor: colors.semantic.theme.border.base.neutral,
            borderRadius: radius.scale.xl,
            backgroundColor: colors.semantic.theme.background.surface.neutral,
            padding: spacing.scale['24'],
            display: 'grid',
            gap: spacing.scale['16'],
          }}
        >
          <h2
            style={{
              margin: spacing.scale['0'],
              fontFamily: typography.scale.h5.semiBold.fontFamily,
              fontSize: typography.scale.h5.semiBold.fontSize,
              fontWeight: typography.scale.h5.semiBold.fontWeight,
              lineHeight: `${typography.scale.h5.semiBold.lineHeight}px`,
              letterSpacing: `${typography.scale.h5.semiBold.letterSpacing}px`,
            }}
          >
            Active Selection
          </h2>

          {/* data-preview-fit: the docs site zooms the banner down when the panel is narrower. */}
          <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
            <Banner
              {...SAMPLE}
              direction={direction}
              state={state === 'auto' ? undefined : state}
              interactive={interactive}
              showBadge={showBadge}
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
            padding: spacing.scale['24'],
            display: 'grid',
            gap: spacing.scale['16'],
          }}
        >
          <h2
            style={{
              margin: spacing.scale['0'],
              fontFamily: typography.scale.h5.semiBold.fontFamily,
              fontSize: typography.scale.h5.semiBold.fontSize,
              fontWeight: typography.scale.h5.semiBold.fontWeight,
              lineHeight: `${typography.scale.h5.semiBold.lineHeight}px`,
              letterSpacing: `${typography.scale.h5.semiBold.letterSpacing}px`,
            }}
          >
            Variant Matrix
          </h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['16'] }}>
            <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
              <Banner {...SAMPLE} direction="horizontal" state="default" interactive={false} />
            </figure>
            <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
              <Banner {...SAMPLE} direction="horizontal" state="hover" interactive={false} />
            </figure>
            <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
              <Banner {...SAMPLE} direction="vertical" state="default" interactive={false} />
            </figure>
            <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
              <Banner {...SAMPLE} direction="vertical" state="hover" interactive={false} />
            </figure>
          </div>
        </section>
      </section>
    </main>
  );
}
