import React, { useMemo, useState } from 'react';

import { border, colors, radius, spacing, typography } from '../../style-tokens';

import { Chip } from './Chip';
import {
  CHIP_SHAPE_OPTIONS,
  CHIP_SIZE_OPTIONS,
  CHIP_TYPE_OPTIONS,
  CHIP_VISUAL_STATE_OPTIONS,
} from './Chip.types';
import type { ChipShape, ChipSize, ChipType, ChipVisualState } from './Chip.types';

const SELECTED_OPTIONS = [false, true] as const;

function toTitle(value: string): string {
  return value.replace(/([A-Z])/g, ' $1').replace(/^./, (char) => char.toUpperCase());
}

function toSelectedLabel(selected: boolean): string {
  return selected ? 'Selected' : 'Unselected';
}

export default function ChipPreviewPage() {
  const [type, setType] = useState<ChipType>('default');
  const [size, setSize] = useState<ChipSize>('md');
  const [shape, setShape] = useState<ChipShape>('rounded');
  const [state, setState] = useState<ChipVisualState>('normal');
  const [selected, setSelected] = useState(false);
  const [label, setLabel] = useState('Label');
  const [avatarInitial, setAvatarInitial] = useState('B');
  const [showLeadingIcon, setShowLeadingIcon] = useState(true);
  const [dismissible, setDismissible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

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
            Chip Preview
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
            Figma node `946:12773` 기준 전체 variant(Type/Size/State/Shape/Selected) 확인 페이지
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
            <span>Type</span>
            <select value={type} onChange={(event) => setType(event.target.value as ChipType)}>
              {CHIP_TYPE_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {toTitle(item)}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Size</span>
            <select value={size} onChange={(event) => setSize(event.target.value as ChipSize)}>
              {CHIP_SIZE_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item.toUpperCase()}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Shape</span>
            <select value={shape} onChange={(event) => setShape(event.target.value as ChipShape)}>
              {CHIP_SHAPE_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {toTitle(item)}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>State</span>
            <select value={state} onChange={(event) => setState(event.target.value as ChipVisualState)}>
              {CHIP_VISUAL_STATE_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {toTitle(item)}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Label</span>
            <input value={label} onChange={(event) => setLabel(event.target.value)} />
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Avatar Initial</span>
            <input
              value={avatarInitial}
              maxLength={spacing.scale['1']}
              onChange={(event) => setAvatarInitial(event.target.value.toUpperCase())}
            />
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
            }}
          >
            <span>Selected</span>
            <input type="checkbox" checked={selected} onChange={(event) => setSelected(event.target.checked)} />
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
            }}
          >
            <span>Lead Icon</span>
            <input type="checkbox" checked={selected} onChange={(event) => setSelected(event.target.checked)} />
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
            }}
          >
            <span>Dismiss Button</span>
            <input type="checkbox" checked={selected} onChange={(event) => setSelected(event.target.checked)} />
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
          {dismissed ? (
            <button type="button" onClick={() => setDismissed(false)} style={{ width: 'fit-content' }}>
              Show chip again
            </button>
          ) : (
            <Chip
              type={type}
              size={size}
              shape={shape}
              selected={selected}
              forceState={forceState}
              avatarInitial={avatarInitial}
              showLeadingIcon={showLeadingIcon}
              onDismiss={dismissible ? () => setDismissed(true) : undefined}
            >
              {label}
            </Chip>
          )}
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
            {CHIP_TYPE_OPTIONS.map((typeItem) => (
              <div key={typeItem} style={{ display: 'grid', gap: spacing.scale['12'] }}>
                <h3
                  style={{
                    margin: spacing.scale['0'],
                    color: colors.semantic.theme.text.base.secondary,
                    fontFamily: typography.scale.bodyS.medium.fontFamily,
                    fontSize: typography.scale.bodyS.medium.fontSize,
                    fontWeight: typography.scale.bodyS.medium.fontWeight,
                    lineHeight: `${typography.scale.bodyS.medium.lineHeight}px`,
                    letterSpacing: `${typography.scale.bodyS.medium.letterSpacing}px`,
                  }}
                >
                  {toTitle(typeItem)}
                </h3>

                {CHIP_SHAPE_OPTIONS.map((shapeItem) => (
                  <div key={`${typeItem}-${shapeItem}`} style={{ display: 'grid', gap: spacing.scale['8'] }}>
                    <span style={{ color: colors.semantic.theme.text.base.secondary }}>{toTitle(shapeItem)}</span>

                    {CHIP_SIZE_OPTIONS.map((sizeItem) => (
                      <div key={`${typeItem}-${shapeItem}-${sizeItem}`} style={{ display: 'grid', gap: spacing.scale['8'] }}>
                        {SELECTED_OPTIONS.map((selectedItem) => (
                          <div
                            key={`${typeItem}-${shapeItem}-${sizeItem}-${selectedItem ? 'selected' : 'unselected'}`}
                            style={{ display: 'grid', gap: spacing.scale['8'] }}
                          >
                            <span style={{ color: colors.semantic.theme.text.base.secondary }}>
                              {sizeItem.toUpperCase()} / {toSelectedLabel(selectedItem)}
                            </span>
                            <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.scale['8'] }}>
                              {CHIP_VISUAL_STATE_OPTIONS.map((stateItem) => (
                                <Chip
                                  key={`${typeItem}-${shapeItem}-${sizeItem}-${selectedItem}-${stateItem}`}
                                  type={typeItem}
                                  size={sizeItem}
                                  shape={shapeItem}
                                  selected={selectedItem}
                                  forceState={stateItem}
                                  showLeadingIcon={showLeadingIcon}
                                  avatarInitial={avatarInitial}
                                >
                                  {`${toTitle(stateItem)}`}
                                </Chip>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </section>
      </section>
    </main>
  );
}
