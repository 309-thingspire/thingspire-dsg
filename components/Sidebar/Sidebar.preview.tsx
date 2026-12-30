import React, { useState } from 'react';

import { colors, spacing, typography } from '../../style-tokens';

import { Sidebar } from './Sidebar';
import { IconBook2Line } from '../icons';

const ROW_ICON = <IconBook2Line aria-hidden width={20} height={20} />;

// Content for the showcase; the component itself shows nothing it was not given.
const SAMPLE = {
  top: {
    user: { name: 'James', handle: '@james', proBadge: true, showTailIcon1: true, showTailIcon2: true },
    captionText: 'A caption is a brief description accompanying an illustration',
  },
  middle: {
    blocks: [
      {
        id: 'block-1',
        heading: 'Teamspaces',
        items: Array.from({ length: 5 }, (_, index) => ({ id: `top-${index + 1}`, label: 'Label', leadIcon: ROW_ICON })),
      },
    ],
  },
  bottom: {
    card: {
      label: 'Label',
      caption: 'A caption is the words printed underneath a picture or cartoon which explain what it is about.',
      primaryButtonLabel: 'Button',
      secondaryButtonLabel: 'Button',
      showCloseButton: true,
    },
    cells: {
      heading: 'Teamspaces',
      items: Array.from({ length: 3 }, (_, index) => ({ id: `bottom-${index + 1}`, label: 'Label', leadIcon: ROW_ICON })),
    },
    user: { name: 'James', handle: '@james', proBadge: true, showTailIcon1: true, showTailIcon2: true },
  },
};

export default function SidebarPreviewPage() {
  const [fill, setFill] = useState(false);
  const [showTop, setShowTop] = useState(true);
  const [showMiddle, setShowMiddle] = useState(true);
  const [showBottom, setShowBottom] = useState(true);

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
            Sidebar Preview
          </h1>
          <p style={{ margin: 0, color: colors.semantic.theme.text.base.secondary }}>
            Top + Middle + Bottom 합성 사이드바 (molecule). fill 토글로 배경 채우기.
          </p>
        </header>

        <div style={{ display: 'flex', gap: spacing.scale['16'], flexWrap: 'wrap' }}>
          <label><input type="checkbox" checked={fill} onChange={(e) => setFill(e.target.checked)} /> Fill</label>
          <label><input type="checkbox" checked={showTop} onChange={(e) => setShowTop(e.target.checked)} /> Top</label>
          <label><input type="checkbox" checked={showMiddle} onChange={(e) => setShowMiddle(e.target.checked)} /> Middle</label>
          <label><input type="checkbox" checked={showBottom} onChange={(e) => setShowBottom(e.target.checked)} /> Bottom</label>
        </div>

        <section
          style={{
            border: `1px solid ${colors.semantic.theme.background.surface.neutralSubtle}`,
            borderRadius: spacing.scale['12'],
            padding: spacing.scale['24'],
            backgroundColor: colors.semantic.theme.background.surface.neutral,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          {/* data-preview-fit: the docs site zooms the 280px instance down when the panel is narrower. */}
          <figure data-preview-fit style={{ margin: spacing.scale['0'], minWidth: spacing.scale['0'] }}>
            <Sidebar
              {...SAMPLE}
              fill={fill}
              showTop={showTop}
              showMiddle={showMiddle}
              showBottom={showBottom}
            />
          </figure>
        </section>

        <section style={{ display: 'grid', gap: spacing.scale['12'] }}>
          <h2 style={{ margin: 0, fontSize: typography.scale.h6.medium.fontSize }}>Fill 비교</h2>
          <div
            style={{
              border: `1px solid ${colors.semantic.theme.background.surface.neutralSubtle}`,
              borderRadius: spacing.scale['12'],
              padding: spacing.scale['24'],
              backgroundColor: colors.semantic.theme.background.surface.neutral,
              display: 'flex',
              gap: spacing.scale['24'],
              flexWrap: 'wrap',
              justifyContent: 'center',
            }}
          >
            {/* minWidth 0 lets each column shrink below 280px so the instance inside can be zoomed. */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr)',
                gap: spacing.scale['8'],
                minWidth: spacing.scale['0'],
              }}
            >
              <span style={{ color: colors.semantic.theme.text.base.secondary }}>fill=true</span>
              <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
                <Sidebar {...SAMPLE} fill={true} />
              </figure>
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'minmax(0, 1fr)',
                gap: spacing.scale['8'],
                minWidth: spacing.scale['0'],
              }}
            >
              <span style={{ color: colors.semantic.theme.text.base.secondary }}>fill=false</span>
              <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
                <Sidebar {...SAMPLE} fill={false} />
              </figure>
            </div>
          </div>
        </section>
      </section>
    </main>
  );
}
