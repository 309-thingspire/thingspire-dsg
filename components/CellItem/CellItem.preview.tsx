import React, { useState } from 'react';

import { colors, spacing, typography } from '../../style-tokens';

import { CellItem } from './CellItem';
import type { CellItemState, CellItemTarget, CellItemType } from './CellItem.types';

// Content for the showcase; the component itself shows nothing it was not given.
const SAMPLE = {
  label: 'Label',
  showLeadIcon: true,
  tailIcon1: true,
  tailIcon2: true,
  badge: '02',
};

const TYPES: CellItemType[] = ['default', 'iconOnly'];
const STATES: CellItemState[] = ['default', 'hover', 'disabled'];
const TARGETS: CellItemTarget[] = ['default', 'indented'];

export default function CellItemPreviewPage() {
  const [type, setType] = useState<CellItemType>('default');
  const [state, setState] = useState<CellItemState>('default');
  const [target, setTarget] = useState<CellItemTarget>('default');
  const [active, setActive] = useState(false);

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
            CellItem Preview
          </h1>
          <p style={{ margin: 0, color: colors.semantic.theme.text.base.secondary }}>
            사이드바 행. type × state × active × target = 18종 매트릭스.
          </p>
        </header>

        <div style={{ display: 'flex', gap: spacing.scale['16'], flexWrap: 'wrap', alignItems: 'center' }}>
          <label>
            Type{' '}
            <select value={type} onChange={(e) => setType(e.target.value as CellItemType)}>
              {TYPES.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
          <label>
            State{' '}
            <select value={state} onChange={(e) => setState(e.target.value as CellItemState)}>
              {STATES.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
          <label>
            Target{' '}
            <select value={target} onChange={(e) => setTarget(e.target.value as CellItemTarget)}>
              {TARGETS.map((option) => <option key={option} value={option}>{option}</option>)}
            </select>
          </label>
          <label>
            <input type="checkbox" checked={active} onChange={(e) => setActive(e.target.checked)} /> Active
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
          {/* data-preview-fit: the docs site zooms the 280px instance down when the panel is narrower. */}
          <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
            <CellItem {...SAMPLE} type={type} forceState={state} active={active} target={target} />
          </figure>
        </section>

        <section style={{ display: 'grid', gap: spacing.scale['12'] }}>
          <h2 style={{ margin: 0, fontSize: typography.scale.h6.medium.fontSize }}>전체 매트릭스 (default type)</h2>
          <div
            style={{
              display: 'grid',
              // CellItem is 280px wide; columns drop to one when two no longer fit.
              gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${spacing.scale['288']}px), 1fr))`,
              gap: spacing.scale['8'],
              border: `1px solid ${colors.semantic.theme.background.surface.neutralSubtle}`,
              borderRadius: spacing.scale['12'],
              padding: spacing.scale['16'],
              backgroundColor: colors.semantic.theme.background.surface.default,
            }}
          >
            {STATES.flatMap((s) => TARGETS.flatMap((t) => [false, true].map((a) => (
              <div
                key={`${s}-${t}-${a}`}
                style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['4'] }}
              >
                <div style={{ fontSize: 11, color: colors.semantic.theme.text.base.secondary }}>{s} / {t} / active={String(a)}</div>
                <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
                  <CellItem {...SAMPLE} forceState={s} target={t} active={a} />
                </figure>
              </div>
            ))))}
          </div>
        </section>

        <section style={{ display: 'grid', gap: spacing.scale['12'] }}>
          <h2 style={{ margin: 0, fontSize: typography.scale.h6.medium.fontSize }}>Icon Only</h2>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              gap: spacing.scale['8'],
              border: `1px solid ${colors.semantic.theme.background.surface.neutralSubtle}`,
              borderRadius: spacing.scale['12'],
              padding: spacing.scale['16'],
              backgroundColor: colors.semantic.theme.background.surface.default,
            }}
          >
            {STATES.map((s) => [false, true].map((a) => (
              <div key={`icon-${s}-${a}`} style={{ display: 'grid', gap: spacing.scale['4'], textAlign: 'center' }}>
                <div style={{ fontSize: 11, color: colors.semantic.theme.text.base.secondary }}>{s} / active={String(a)}</div>
                <CellItem {...SAMPLE} type="iconOnly" forceState={s} active={a} />
              </div>
            )))}
          </div>
        </section>
      </section>
    </main>
  );
}
