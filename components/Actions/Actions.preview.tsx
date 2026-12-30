'use client';

import React, { useState } from 'react';

import { colors, spacing, typography } from '../../style-tokens';

import { Actions } from './Actions';
import type { ActionsDevice, ActionsType } from './Actions.types';

// Content for the showcase; the component itself shows nothing it was not given.
const SAMPLE = {
  primaryLabel: 'Get started',
  secondaryLabel: 'Try Blank free',
  inputActionLabel: 'Get early access',
  tabs: [
    { id: 'monthly', label: 'Monthly' },
    { id: 'annual', label: 'Annual', badge: 'Save 25%' },
  ],
  defaultActiveTabId: 'annual',
};

const TYPES: ActionsType[] = ['button', 'input', 'tabs'];
const DEVICES: ActionsDevice[] = ['desktop', 'mobile'];

export default function ActionsPreviewPage() {
  const [type, setType] = useState<ActionsType>('button');
  const [device, setDevice] = useState<ActionsDevice>('desktop');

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
            Actions Preview
          </h1>
          <p style={{ margin: 0, color: colors.semantic.theme.text.base.secondary }}>
            Hero / 가입 영역에 사용되는 액션 단위. 3 type × 2 device = 6 variants.
          </p>
        </header>

        <div style={{ display: 'flex', gap: spacing.scale['16'], flexWrap: 'wrap', alignItems: 'center' }}>
          <label>
            Type{' '}
            <select value={type} onChange={(event) => setType(event.target.value as ActionsType)}>
              {TYPES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
          <label>
            Device{' '}
            <select value={device} onChange={(event) => setDevice(event.target.value as ActionsDevice)}>
              {DEVICES.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </label>
        </div>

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
            <Actions {...SAMPLE} type={type} device={device} />
          </figure>
        </section>

        <section style={{ display: 'grid', gap: spacing.scale['12'] }}>
          <h2 style={{ margin: 0, fontSize: typography.scale.h6.medium.fontSize }}>전체 매트릭스 (3 × 2)</h2>
          <div
            style={{
              display: 'grid',
              // Columns drop to one when the widest variant (390px) no longer fits twice.
              gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${spacing.scale['390']}px), 1fr))`,
              gap: spacing.scale['16'],
              border: `1px solid ${colors.semantic.theme.background.surface.neutralSubtle}`,
              borderRadius: spacing.scale['12'],
              padding: spacing.scale['16'],
              backgroundColor: colors.semantic.theme.background.surface.default,
            }}
          >
            {TYPES.flatMap((t) =>
              DEVICES.map((d) => (
                <div
                  key={`${t}-${d}`}
                  style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['6'] }}
                >
                  <span style={{ fontSize: 11, color: colors.semantic.theme.text.base.secondary }}>
                    type={t} / device={d}
                  </span>
                  <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
                    <Actions {...SAMPLE} type={t} device={d} />
                  </figure>
                </div>
              )),
            )}
          </div>
        </section>
      </section>
    </main>
  );
}
