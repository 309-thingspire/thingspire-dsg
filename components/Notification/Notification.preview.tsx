import React, { useState } from 'react';

import { border, colors, radius, spacing, typography } from '../../style-tokens';

import { Notification } from './Notification';
import {
  NOTIFICATION_SIZE_OPTIONS,
  NOTIFICATION_STATUS_OPTIONS,
  type NotificationSize,
  type NotificationStatus,
} from './Notification.types';


function toTitle(value: string): string {
  return value.charAt(spacing.scale['0']).toUpperCase() + value.slice(spacing.scale['1']);
}

export default function NotificationPreviewPage() {
  const [size, setSize] = useState<NotificationSize>('md');
  const [status, setStatus] = useState<NotificationStatus>('info');
  const [title, setTitle] = useState('Title');
  const [description, setDescription] = useState('Description');
  const [primaryActionLabel, setPrimaryActionLabel] = useState('Button');
  const [secondaryActionLabel, setSecondaryActionLabel] = useState('Button');
  const [showLeadIcon, setShowLeadIcon] = useState(true);
  const [showTailIcon, setShowTailIcon] = useState(true);
  const [showActions, setShowActions] = useState(true);
  const [dismissible, setDismissible] = useState(true);
  const [floating, setFloating] = useState(true);
  const [visible, setVisible] = useState(true);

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
            Notification Preview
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
            Figma node `2066:51710` 기준 Size/Status 변형 + 인터랙션 토글 검증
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
            gap: spacing.scale['12'],
            gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${spacing.scale['224']}px), 1fr))`,
          }}
        >
          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Size</span>
            <select value={size} onChange={(event) => setSize(event.target.value as NotificationSize)}>
              {NOTIFICATION_SIZE_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {item.toUpperCase()}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Status</span>
            <select value={status} onChange={(event) => setStatus(event.target.value as NotificationStatus)}>
              {NOTIFICATION_STATUS_OPTIONS.map((item) => (
                <option key={item} value={item}>
                  {toTitle(item)}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Title</span>
            <input value={title} onChange={(event) => setTitle(event.target.value)} />
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Description</span>
            <input value={description} onChange={(event) => setDescription(event.target.value)} />
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Primary Action</span>
            <input value={primaryActionLabel} onChange={(event) => setPrimaryActionLabel(event.target.value)} />
          </label>

          <label style={{ display: 'grid', gap: spacing.scale['4'] }}>
            <span>Secondary Action</span>
            <input value={secondaryActionLabel} onChange={(event) => setSecondaryActionLabel(event.target.value)} />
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
            }}
          >
            <span>Actions (md)</span>
            <input type="checkbox" checked={showActions} onChange={(event) => setShowActions(event.target.checked)} />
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
            <span>Floating (shadow, 400px)</span>
            <input type="checkbox" checked={showActions} onChange={(event) => setShowActions(event.target.checked)} />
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
            <span>Dismissible</span>
            <input
              type="checkbox"
              checked={dismissible}
              onChange={(event) => {
                setDismissible(event.target.checked);
                setVisible(true);
              }}
            />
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

          {visible ? (
            // Non-div wrapper: the docs site clears backgrounds on `main > section > section > div (> div)`.
            // data-preview-fit: the docs site zooms the notification down if its content overflows a narrow panel.
            <figure data-preview-fit style={{ margin: spacing.scale['0'] }}>
              <Notification
                size={size}
                status={status}
                title={title}
                description={description}
                showLeadIcon={showLeadIcon}
                showTailIcon={showTailIcon}
                showActions={showActions}
                floating={floating}
                primaryActionLabel={primaryActionLabel}
                secondaryActionLabel={secondaryActionLabel}
                onDismiss={dismissible ? () => setVisible(false) : undefined}
              />
            </figure>
          ) : (
            <button
              type="button"
              onClick={() => setVisible(true)}
              style={{
                width: 'fit-content',
                minHeight: spacing.scale['40'],
                paddingInline: spacing.scale['12'],
                borderStyle: 'solid',
                borderWidth: border.width['1'],
                borderColor: colors.semantic.theme.border.base.neutral,
                borderRadius: radius.scale.md,
                backgroundColor: colors.semantic.theme.background.input.normal,
                color: colors.semantic.theme.text.base.primary,
              }}
            >
              Restore Notification
            </button>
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
            {NOTIFICATION_SIZE_OPTIONS.map((sizeItem) => (
              <div
                key={sizeItem}
                style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['8'] }}
              >
                <strong>{sizeItem.toUpperCase()}</strong>
                <div
                  style={{
                    display: 'grid',
                    gap: spacing.scale['12'],
                    // 400px = the notification's own width; columns drop to one below that.
                    gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${spacing.scale['400']}px), 1fr))`,
                  }}
                >
                  {NOTIFICATION_STATUS_OPTIONS.map((statusItem) => (
                    <figure key={`${sizeItem}-${statusItem}`} data-preview-fit style={{ margin: spacing.scale['0'] }}>
                      <Notification
                        size={sizeItem}
                        status={statusItem}
                        title={title}
                        description={description}
                        showLeadIcon={showLeadIcon}
                        showTailIcon={showTailIcon}
                        showActions={showActions}
                        primaryActionLabel={primaryActionLabel}
                        secondaryActionLabel={secondaryActionLabel}
                        onDismiss={dismissible ? () => undefined : undefined}
                      />
                    </figure>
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
