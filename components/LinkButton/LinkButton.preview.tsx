import React, { useMemo, useState } from 'react';

import { border, colors, radius, spacing, typography } from '../../style-tokens';
import { LinkButton } from './LinkButton';
import type { LinkButtonSize, LinkButtonTarget, LinkButtonVisualState } from './LinkButton.types';


const TARGETS: LinkButtonTarget[] = ['default', 'destructive', 'brand'];
const SIZES: LinkButtonSize[] = ['sm', 'md'];
const STATES: LinkButtonVisualState[] = ['default', 'hover', 'focus', 'disabled'];

function toTitle(value: string): string {
  return value.replace(/([A-Z])/g, ' $1').replace(/^./, (char) => char.toUpperCase());
}

export default function LinkButtonPreviewPage() {
  const [target, setTarget] = useState<LinkButtonTarget>('default');
  const [size, setSize] = useState<LinkButtonSize>('md');
  const [state, setState] = useState<LinkButtonVisualState>('default');
  const [label, setLabel] = useState('Button');
  const [badgeLabel, setBadgeLabel] = useState('16');
  const [showLeadIcon, setShowLeadIcon] = useState(true);
  const [showTailIcon, setShowTailIcon] = useState(true);
  const [showBadge, setShowBadge] = useState(true);
  const [underline, setUnderline] = useState(false);
  const [asLink, setAsLink] = useState(false);

  const disabled = state === 'disabled';
  const forceState = useMemo(() => state, [state]);

  return (
    <main
      style={{
        minHeight: spacing.scale['844'],
        backgroundColor: colors.semantic.theme.background.surface.default,
        color: colors.semantic.theme.text.base.primary,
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
            Link Button Preview
          </h1>
          <p
            style={{
              margin: spacing.scale['0'],
              color: colors.semantic.theme.text.base.secondary,
              fontFamily: typography.scale.bodyS.regular.fontFamily,
              fontSize: typography.scale.bodyS.regular.fontSize,
              fontWeight: typography.scale.bodyS.regular.fontWeight,
              lineHeight: `${typography.scale.bodyS.regular.lineHeight}px`,
              letterSpacing: `${typography.scale.bodyS.regular.letterSpacing}px`,
            }}
          >
            Figma node `1284:20543` 기준 (Target/Size/State + Lead/Tail/Badge)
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
            display: 'flex',
            flexWrap: 'wrap',
            gap: spacing.scale['12'],
          }}
        >
          <label style={{ display: 'grid', gap: spacing.scale['4'], minWidth: spacing.scale['224'] }}>
            <span>Target</span>
            <select value={target} onChange={(event) => setTarget(event.target.value as LinkButtonTarget)}>
              {TARGETS.map((item) => (
                <option key={item} value={item}>
                  {toTitle(item)}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'], minWidth: spacing.scale['224'] }}>
            <span>Size</span>
            <select value={size} onChange={(event) => setSize(event.target.value as LinkButtonSize)}>
              {SIZES.map((item) => (
                <option key={item} value={item}>
                  {item.toUpperCase()}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'], minWidth: spacing.scale['224'] }}>
            <span>State</span>
            <select value={state} onChange={(event) => setState(event.target.value as LinkButtonVisualState)}>
              {STATES.map((item) => (
                <option key={item} value={item}>
                  {toTitle(item)}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'], minWidth: spacing.scale['224'] }}>
            <span>Label</span>
            <input value={label} onChange={(event) => setLabel(event.target.value)} />
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'], minWidth: spacing.scale['224'] }}>
            <span>Badge Label</span>
            <input value={badgeLabel} onChange={(event) => setBadgeLabel(event.target.value)} />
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
              backgroundColor: colors.semantic.theme.background.input.normal,
              minWidth: spacing.scale['224'],
            }}
          >
            <span>Lead Icon</span>
            <input type="checkbox" checked={showLeadIcon} onChange={(event) => setShowLeadIcon(event.target.checked)} />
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
              backgroundColor: colors.semantic.theme.background.input.normal,
              minWidth: spacing.scale['224'],
            }}
          >
            <span>Tail Icon</span>
            <input type="checkbox" checked={showTailIcon} onChange={(event) => setShowTailIcon(event.target.checked)} />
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
              backgroundColor: colors.semantic.theme.background.input.normal,
              minWidth: spacing.scale['224'],
            }}
          >
            <span>Badge</span>
            <input type="checkbox" checked={showBadge} onChange={(event) => setShowBadge(event.target.checked)} />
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
              backgroundColor: colors.semantic.theme.background.input.normal,
              minWidth: spacing.scale['224'],
            }}
          >
            <span>Underline</span>
            <input type="checkbox" checked={showBadge} onChange={(event) => setShowBadge(event.target.checked)} />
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
              backgroundColor: colors.semantic.theme.background.input.normal,
              minWidth: spacing.scale['224'],
            }}
          >
            <span>Href (renders a link)</span>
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
          <h2 style={{ margin: spacing.scale['0'] }}>Active Selection</h2>
          <LinkButton
            target={target}
            size={size}
            forceState={forceState}
            disabled={disabled}
            showLeadIcon={showLeadIcon}
            showTailIcon={showTailIcon}
            showBadge={showBadge}
            badgeLabel={badgeLabel}
            underline={underline}
            href={asLink ? '#' : undefined}
          >
            {label}
          </LinkButton>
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
          <h2 style={{ margin: spacing.scale['0'] }}>Variant Matrix</h2>
          <div style={{ display: 'grid', gap: spacing.scale['16'] }}>
            {TARGETS.map((targetItem) => (
              <div key={targetItem} style={{ display: 'grid', gap: spacing.scale['8'] }}>
                <span style={{ color: colors.semantic.theme.text.base.secondary }}>{toTitle(targetItem)}</span>
                <div style={{ display: 'grid', gap: spacing.scale['12'] }}>
                  {SIZES.map((sizeItem) => (
                    <div key={`${targetItem}-${sizeItem}`} style={{ display: 'grid', gap: spacing.scale['8'] }}>
                      <span style={{ color: colors.semantic.theme.text.base.secondary }}>{sizeItem.toUpperCase()}</span>
                      <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.scale['12'] }}>
                        {STATES.map((stateItem) => (
                          <LinkButton
                            key={`${targetItem}-${sizeItem}-${stateItem}`}
                            target={targetItem}
                            size={sizeItem}
                            forceState={stateItem}
                            disabled={stateItem === 'disabled'}
                            showLeadIcon={showLeadIcon}
                            showTailIcon={showTailIcon}
                            showBadge={showBadge}
                            badgeLabel={badgeLabel}
                          >
                            {label}
                          </LinkButton>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
