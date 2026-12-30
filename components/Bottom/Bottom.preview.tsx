import React, { useState } from 'react';

import { colors, spacing, typography } from '../../style-tokens';

import { Bottom } from './Bottom';
import { IconBook2Line } from '../icons';

// Content for the showcase; the component itself shows nothing it was not given.
const SAMPLE = {
  card: {
    label: 'Label',
    caption: 'A caption is the words printed underneath a picture or cartoon which explain what it is about.',
    primaryButtonLabel: 'Button',
    secondaryButtonLabel: 'Button',
    showCloseButton: true,
  },
  cells: {
    heading: 'Teamspaces',
    items: Array.from({ length: 3 }, (_, index) => ({ id: `item-${index + 1}`, label: 'Label', leadIcon: <IconBook2Line aria-hidden width={20} height={20} /> })),
  },
  user: { name: 'James', handle: '@james', proBadge: true, showTailIcon1: true, showTailIcon2: true },
};

export default function BottomPreviewPage() {
  const [showCard, setShowCard] = useState(true);
  const [showCells, setShowCells] = useState(true);
  const [showUser, setShowUser] = useState(true);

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
            }}
          >
            Bottom Preview
          </h1>
          <p style={{ margin: 0, color: colors.semantic.theme.text.base.secondary }}>
            사이드바 하단 영역 합성: InfoCard(lg) + Cells block + User.
          </p>
        </header>

        <div style={{ display: 'flex', gap: spacing.scale['16'], flexWrap: 'wrap' }}>
          <label><input type="checkbox" checked={showCard} onChange={(e) => setShowCard(e.target.checked)} /> Card</label>
          <label><input type="checkbox" checked={showCells} onChange={(e) => setShowCells(e.target.checked)} /> Cells</label>
          <label><input type="checkbox" checked={showUser} onChange={(e) => setShowUser(e.target.checked)} /> User</label>
        </div>

        <section
          style={{
            border: `1px solid ${colors.semantic.theme.background.surface.neutralSubtle}`,
            borderRadius: spacing.scale['12'],
            padding: spacing.scale['24'],
            backgroundColor: colors.semantic.theme.background.surface.default,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          {/* data-preview-fit: the docs site zooms the 280px instance down when the panel is narrower. */}
          <figure data-preview-fit style={{ margin: spacing.scale['0'], minWidth: spacing.scale['0'] }}>
            <Bottom {...SAMPLE} showCard={showCard} showCells={showCells} showUser={showUser} />
          </figure>
        </section>
      </section>
    </main>
  );
}
