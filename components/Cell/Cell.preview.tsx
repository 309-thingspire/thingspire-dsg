import React, { useState } from 'react';

import { colors, spacing, typography } from '../../style-tokens';

import { IconBook2Line } from '../icons';

import { Cell } from './Cell';

// Content for the showcase; the component itself shows nothing it was not given.
const SAMPLE = {
  label: 'Label',
  leadIcon: <IconBook2Line aria-hidden width={20} height={20} />,
  childItems: Array.from({ length: 4 }, () => ({ label: 'Label' })),
};

export default function CellPreviewPage() {
  const [expandable, setExpandable] = useState(true);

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
            Cell Preview
          </h1>
          <p style={{ margin: 0, color: colors.semantic.theme.text.base.secondary }}>
            CellItem 헤더 + 선택적 indented 자식. expandable 토글로 확장.
          </p>
        </header>

        <label>
          <input type="checkbox" checked={expandable} onChange={(e) => setExpandable(e.target.checked)} /> Expandable
        </label>

        <section
          style={{
            border: `1px solid ${colors.semantic.theme.background.surface.neutralSubtle}`,
            borderRadius: spacing.scale['12'],
            padding: spacing.scale['24'],
            backgroundColor: colors.semantic.theme.background.surface.default,
            display: 'flex',
            gap: spacing.scale['24'],
          }}
        >
          {/* data-preview-fit: the docs site zooms the 280px instance down when the panel is narrower. */}
          <figure data-preview-fit style={{ margin: spacing.scale['0'], minWidth: spacing.scale['0'] }}>
            <Cell {...SAMPLE} expandable={expandable} />
          </figure>
        </section>

        {/* Variants — mirroring Figma carbonscope CellItem matrix
            (file vsK9x80KMmYCfjkSOnaixv, node 2616:10469) so the doc
            page demonstrates the full state grid at a glance. */}
        <section
          style={{
            border: `1px solid ${colors.semantic.theme.background.surface.neutralSubtle}`,
            borderRadius: spacing.scale['12'],
            padding: spacing.scale['24'],
            backgroundColor: colors.semantic.theme.background.surface.default,
            display: 'grid',
            // Cell is 280px wide; columns drop to one when two no longer fit.
            gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${spacing.scale['288']}px), 1fr))`,
            gap: spacing.scale['16'],
          }}
        >
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['8'] }}>
            <span style={{ color: colors.semantic.theme.text.base.secondary, fontSize: 12 }}>Default</span>
            <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
              <Cell {...SAMPLE} expandable={false} />
            </figure>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['8'] }}>
            <span style={{ color: colors.semantic.theme.text.base.secondary, fontSize: 12 }}>With badge</span>
            <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
              <Cell {...SAMPLE} expandable={false} badge />
            </figure>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['8'] }}>
            <span style={{ color: colors.semantic.theme.text.base.secondary, fontSize: 12 }}>With tail icons</span>
            <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
              <Cell {...SAMPLE} expandable={false} tailIcon1 tailIcon2 />
            </figure>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['8'] }}>
            <span style={{ color: colors.semantic.theme.text.base.secondary, fontSize: 12 }}>Active</span>
            <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
              <Cell {...SAMPLE} expandable={false} active />
            </figure>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['8'] }}>
            <span style={{ color: colors.semantic.theme.text.base.secondary, fontSize: 12 }}>Expandable, collapsed</span>
            <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
              <Cell {...SAMPLE} expandable defaultExpanded={false} />
            </figure>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['8'] }}>
            <span style={{ color: colors.semantic.theme.text.base.secondary, fontSize: 12 }}>Expandable, expanded</span>
            <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
              <Cell {...SAMPLE} expandable defaultExpanded />
            </figure>
          </div>
        </section>
      </section>
    </main>
  );
}
