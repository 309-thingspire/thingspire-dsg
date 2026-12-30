'use client';

import React, { useState } from 'react';

import { colors, spacing, typography } from '../../style-tokens';

import { AdditionalContent } from './AdditionalContent';
import type { AdditionalContentType } from './AdditionalContent.types';

const CAPTION = 'A caption is a brief description accompanying an illustration';

// Content for the showcase; the component itself shows nothing it was not given.
const SAMPLE = {
  buttonLabel: 'Button',
  tags: ['Best sellers', 'Pro access', 'UI Kits', 'Framer'],
  segmentedTabs: [
    { id: 'tab-1', label: 'Label' },
    { id: 'tab-2', label: 'Label', badge: '12' },
  ],
  defaultActiveSegmentId: 'tab-2',
};

const TYPES: AdditionalContentType[] = [
  'divider',
  'label',
  'caption',
  'button',
  'doubleButton',
  'searchInput',
  'tags',
  'segmented',
];

export default function AdditionalContentPreviewPage() {
  const [type, setType] = useState<AdditionalContentType>('divider');

  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: colors.semantic.theme.background.surface.default,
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
              margin: 0,
              fontFamily: typography.scale.h3.bold.fontFamily,
              fontSize: typography.scale.h3.bold.fontSize,
              fontWeight: typography.scale.h3.bold.fontWeight,
              lineHeight: `${typography.scale.h3.bold.lineHeight}px`,
              letterSpacing: `${typography.scale.h3.bold.letterSpacing}px`,
            }}
          >
            Additional Content Preview
          </h1>
          <p style={{ margin: 0, color: colors.semantic.theme.text.base.secondary }}>
            FeatureCard / 콘텐츠 카드 안에 넣는 보조 영역. 8 sub-shape (320 wide).
          </p>
        </header>

        <label>
          Type{' '}
          <select value={type} onChange={(event) => setType(event.target.value as AdditionalContentType)}>
            {TYPES.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </label>

        <section
          style={{
            border: `1px solid ${colors.semantic.theme.background.surface.neutralSubtle}`,
            borderRadius: spacing.scale['12'],
            padding: spacing.scale['24'],
            backgroundColor: colors.semantic.theme.background.surface.default,
            display: 'flex',
            justifyContent: 'flex-start',
          }}
        >
          {/* data-preview-fit: the docs site zooms the instance down when the panel is narrower. */}
          <figure data-preview-fit style={{ margin: spacing.scale['0'], minWidth: spacing.scale['0'] }}>
            <AdditionalContent {...SAMPLE} type={type} text={type === 'caption' ? CAPTION : 'Label'} />
          </figure>
        </section>

        <section style={{ display: 'grid', gap: spacing.scale['12'] }}>
          <h2 style={{ margin: 0, fontSize: typography.scale.h6.medium.fontSize }}>전체 8 type</h2>
          <div
            style={{
              display: 'grid',
              gap: spacing.scale['8'],
              border: `1px solid ${colors.semantic.theme.background.surface.neutralSubtle}`,
              borderRadius: spacing.scale['12'],
              padding: spacing.scale['16'],
              backgroundColor: colors.semantic.theme.background.surface.default,
            }}
          >
            {TYPES.map((t) => (
              <div key={t} style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['4'] }}>
                <span style={{ fontSize: 11, color: colors.semantic.theme.text.base.secondary }}>type={t}</span>
                <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
                  <AdditionalContent {...SAMPLE} type={t} text={t === 'caption' ? CAPTION : 'Label'} />
                </figure>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
