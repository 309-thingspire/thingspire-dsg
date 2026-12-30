'use client';

import React, { useState } from 'react';

import { colors, spacing, typography } from '../../style-tokens';

import { AdditionalMeta } from './AdditionalMeta';
import type { AdditionalMetaType } from './AdditionalMeta.types';
import type { AdditionalMetaProps } from './AdditionalMeta.types';

// Content for the showcase; the component itself shows nothing it was not given.
const SAMPLE: AdditionalMetaProps = {
  primaryLabel: 'Button',
  secondaryLabel: 'Button',
  badges: [
    { id: 'badge-1', label: 'Badge', tone: 'green' },
    { id: 'badge-2', label: 'Badge', tone: 'orange' },
    { id: 'badge-3', label: 'Badge', tone: 'blue' },
  ],
  text: 'Design better and spend less time without restricting creative freedom.',
  placeholder: 'Placeholder',
  tabs: [
    { id: 'tab-1', label: 'Label' },
    { id: 'tab-2', label: 'Label', badge: '12' },
  ],
  defaultActiveTabId: 'tab-2',
  ratingValue: '4.8',
};

const TYPES: AdditionalMetaType[] = [
  'buttonGroupH',
  'buttonGroupV',
  'badgeContainer',
  'text',
  'divider',
  'input',
  'tabMenu',
  'avatar',
  'icon',
  'rating',
  'pagination',
  'empty',
];

export default function AdditionalMetaPreviewPage() {
  const [type, setType] = useState<AdditionalMetaType>('buttonGroupH');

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
            Additional Meta Preview
          </h1>
          <p style={{ margin: 0, color: colors.semantic.theme.text.base.secondary }}>
            컴팩트 메타/인디케이터 보조 영역. 12 sub-shape (320 wide).
          </p>
        </header>

        <label>
          Type{' '}
          <select value={type} onChange={(event) => setType(event.target.value as AdditionalMetaType)}>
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
            <AdditionalMeta {...SAMPLE} type={type} />
          </figure>
        </section>

        <section style={{ display: 'grid', gap: spacing.scale['12'] }}>
          <h2 style={{ margin: 0, fontSize: typography.scale.h6.medium.fontSize }}>전체 12 type</h2>
          <div
            style={{
              display: 'grid',
              gap: spacing.scale['16'],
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
                  <AdditionalMeta {...SAMPLE} type={t} />
                </figure>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
