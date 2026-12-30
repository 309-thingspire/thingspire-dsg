import React, { useMemo, useState } from 'react';

import { border, colors, radius, spacing, typography } from '../../style-tokens';

import { TaskCard } from './TaskCard';
import type { TaskCardState } from './TaskCard.types';

// Content for the showcase; the component itself shows nothing it was not given.
const SAMPLE = {
  headline: 'Create a new job post',
  description: 'Design better and spend less time without restricting creative freedom.',
  caption: 'CFW-481',
  tags: ['Design', 'Hiring'],
};

const STATES: Array<'auto' | TaskCardState> = ['auto', 'default', 'hover'];

const textTokens = colors.semantic.theme.text.base;

function toTitle(value: string): string {
  return value.charAt(0).toUpperCase() + value.slice(1);
}

export default function TaskCardPreviewPage() {
  const [state, setState] = useState<'auto' | TaskCardState>('auto');
  const [interactive, setInteractive] = useState(true);
  const [showDescription, setShowDescription] = useState(true);
  const [showSecondTag, setShowSecondTag] = useState(true);

  const tags = useMemo(() => {
    return showSecondTag ? ['Design', 'Hiring'] : ['Design'];
  }, [showSecondTag]);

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
            Task Card Preview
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
            Figma state(Default/Hover) 및 hover 상호작용 검증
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
            <span>State</span>
            <select
              value={state}
              onChange={(event) => setState(event.target.value as 'auto' | TaskCardState)}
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
            <span>Description</span>
            <input type="checkbox" checked={showDescription} onChange={(event) => setShowDescription(event.target.checked)} />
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
            <span>Second Tag</span>
            <input type="checkbox" checked={showSecondTag} onChange={(event) => setShowSecondTag(event.target.checked)} />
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

          {/* data-preview-fit: the docs site zooms the 400px card down when the panel is narrower. */}
          <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
            <TaskCard
              {...SAMPLE}
              state={state === 'auto' ? undefined : state}
              interactive={interactive}
              description={
                showDescription ? 'Design better and spend less time without restricting creative freedom.' : ''
              }
              tags={tags}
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

          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['12'] }}>
            <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
              <TaskCard {...SAMPLE} state="default" interactive={false} />
            </figure>
            <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
              <TaskCard {...SAMPLE} state="hover" interactive={false} />
            </figure>
          </div>
        </section>
      </section>
    </main>
  );
}
