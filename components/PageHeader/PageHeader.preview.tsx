'use client';

import React, { useState } from 'react';

import { colors, spacing, typography } from '../../style-tokens';

import { PageHeader } from './PageHeader';
import type { PageHeaderProps } from './PageHeader.types';
import { IconAddLine } from '../icons';

const ADD_ICON = <IconAddLine aria-hidden width={16} height={16} />;

// Content for the showcase; the component itself shows nothing it was not given.
const SAMPLE: PageHeaderProps = {
  headline: 'Medium length headline',
  description: 'Design better and spend less time without restricting creative freedom.',
  showBackButton: true,
  topActions: [
    { id: 'top-1', label: 'Button', variant: 'tertiary', leadIcon: ADD_ICON },
    { id: 'top-2', label: 'Button', variant: 'primary', leadIcon: ADD_ICON },
  ],
  bottomLeftActions: [
    { id: 'bl-1', label: 'Button', variant: 'secondary', leadIcon: ADD_ICON },
    { id: 'bl-2', label: 'Button', variant: 'secondary', leadIcon: ADD_ICON },
  ],
  bottomRightActions: [
    { id: 'br-1', label: 'Button', variant: 'ghost', leadIcon: ADD_ICON },
    { id: 'br-2', label: 'Button', variant: 'secondary', leadIcon: ADD_ICON },
  ],
};

export default function PageHeaderPreviewPage() {
  const [showTop, setShowTop] = useState(true);
  const [showBottom, setShowBottom] = useState(true);
  const [showBackButton, setShowBackButton] = useState(true);
  const [showDescription, setShowDescription] = useState(true);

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
            Page Header Preview
          </h1>
          <p style={{ margin: 0, color: colors.semantic.theme.text.base.secondary }}>
            페이지 헤더 (back + headline + description + actions / 보조 button row). Top + Bottom 합성.
          </p>
        </header>

        <div style={{ display: 'flex', gap: spacing.scale['16'], flexWrap: 'wrap', alignItems: 'center' }}>
          <label>
            <input type="checkbox" checked={showTop} onChange={(e) => setShowTop(e.target.checked)} /> Top
          </label>
          <label>
            <input type="checkbox" checked={showBottom} onChange={(e) => setShowBottom(e.target.checked)} /> Bottom
          </label>
          <label>
            <input
              type="checkbox"
              checked={showBackButton}
              onChange={(e) => setShowBackButton(e.target.checked)}
            />{' '}
            Back button
          </label>
          <label>
            <input
              type="checkbox"
              checked={showDescription}
              onChange={(e) => setShowDescription(e.target.checked)}
            />{' '}
            Description
          </label>
        </div>

        <section
          style={{
            border: `1px solid ${colors.semantic.theme.background.surface.neutralSubtle}`,
            borderRadius: spacing.scale['12'],
            padding: spacing.scale['24'],
            backgroundColor: colors.semantic.theme.background.surface.default,
          }}
        >
          {/* data-preview-fit: the docs site zooms the instance down when the panel is narrower. */}
          <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
            <PageHeader
              {...SAMPLE}
              showTop={showTop}
              showBottom={showBottom}
              showBackButton={showBackButton}
              showDescription={showDescription}
            />
          </figure>
        </section>

        <section style={{ display: 'grid', gap: spacing.scale['12'] }}>
          <h2 style={{ margin: 0, fontSize: typography.scale.h6.medium.fontSize }}>섹션 조합</h2>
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
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['6'] }}>
              <span style={{ fontSize: 11, color: colors.semantic.theme.text.base.secondary }}>top + bottom</span>
              <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
                <PageHeader {...SAMPLE} />
              </figure>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['6'] }}>
              <span style={{ fontSize: 11, color: colors.semantic.theme.text.base.secondary }}>top only</span>
              <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
                <PageHeader {...SAMPLE} showBottom={false} />
              </figure>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['6'] }}>
              <span style={{ fontSize: 11, color: colors.semantic.theme.text.base.secondary }}>bottom only</span>
              <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
                <PageHeader {...SAMPLE} showTop={false} />
              </figure>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['6'] }}>
              <span style={{ fontSize: 11, color: colors.semantic.theme.text.base.secondary }}>no description</span>
              <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
                <PageHeader {...SAMPLE} showBottom={false} showDescription={false} />
              </figure>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
