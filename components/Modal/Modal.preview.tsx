'use client';

import React, { useState } from 'react';

import { border, colors, radius, spacing, typography } from '../../style-tokens';
import { Button } from '../Button/Button';
import { IconAppleFill, IconGoogleFill, IconLinkM, IconTwitterFill } from '../icons';

import { Modal } from './Modal';
import type { ModalProps, ModalType } from './Modal.types';

const textBase = colors.semantic.theme.text.base;

// Figma node 2534:54220 — type, label, frame height.
const TYPES: Array<{ type: ModalType; label: string; height: number }> = [
  { type: 'info', label: 'Info', height: 214 },
  { type: 'payment', label: 'Payment', height: 382 },
  { type: 'login', label: 'Log in', height: 442 },
  { type: 'inviteFriend', label: 'Invite a Friend', height: 498 },
  { type: 'update', label: 'Update', height: 510 },
  { type: 'slot', label: 'Slot', height: 328 },
];

const captionStyle = {
  margin: spacing.scale['0'],
  fontFamily: typography.scale.captionM.medium.fontFamily,
  fontSize: typography.scale.captionM.medium.fontSize,
  fontWeight: typography.scale.captionM.medium.fontWeight,
  lineHeight: `${typography.scale.captionM.medium.lineHeight}px`,
  color: textBase.secondary,
};

const sectionTitleStyle = {
  margin: spacing.scale['0'],
  fontFamily: typography.scale.bodyS.medium.fontFamily,
  fontSize: typography.scale.bodyS.medium.fontSize,
  fontWeight: typography.scale.bodyS.medium.fontWeight,
  lineHeight: `${typography.scale.bodyS.medium.lineHeight}px`,
};

// data-preview-fit: the docs site zooms the panel down if its content overflows a narrow cell. The figure
// takes the panel's own sizing (width 100%, max 400px) so the centred panel keeps its width.
const modalFitStyle = {
  margin: spacing.scale['0'],
  minWidth: spacing.scale['0'],
  width: '100%',
  maxWidth: spacing.scale['400'],
};

// Below ~270px the panel's billing toggle no longer fits, so hold the panel at 288px and let the
// figure zoom it down instead of squeezing it.
function ModalFit({ children }: { children: React.ReactNode }) {
  return (
    <figure data-preview-fit style={modalFitStyle}>
      <div style={{ minWidth: spacing.scale['288'] }}>{children}</div>
    </figure>
  );
}

const ICON_STYLE = { width: 16, height: 16, flexShrink: 0, color: colors.semantic.theme.icon.base.secondary };
const TEXT = {
  headline: 'Medium length headline',
  description: 'Design better and spend less time without restricting creative freedom.',
};

// Content for the showcase; the component itself shows nothing it was not given.
const SAMPLES: Record<ModalType, ModalProps> = {
  info: { ...TEXT, type: 'info', primaryAction: { label: 'Button' }, secondaryAction: { label: 'Button' } },
  payment: {
    ...TEXT,
    type: 'payment',
    plans: [
      { id: 'monthly', label: 'Monthly' },
      { id: 'annual', label: 'Annual', badge: 'Save 25%' },
    ],
    defaultSelectedPlanId: 'annual',
    primaryAction: { label: 'Button' },
  },
  login: {
    ...TEXT,
    type: 'login',
    primaryAction: { label: 'Button' },
    socialActions: [
      { label: 'Google', leftIcon: <IconGoogleFill aria-hidden style={ICON_STYLE} /> },
      { label: 'Apple', leftIcon: <IconAppleFill aria-hidden style={ICON_STYLE} /> },
    ],
  },
  inviteFriend: {
    ...TEXT,
    type: 'inviteFriend',
    invitedFriends: [
      { id: 'anna', name: 'Anna Green', email: 'anna@example.com', rewardLabel: '+ €10' },
      { id: 'george', name: 'George Jones', email: 'george@example.com', rewardLabel: '+ €10' },
      { id: 'dan', name: 'Dan Shepherd', email: 'dan@example.com', rewardLabel: '+ €10' },
    ],
    shareActions: [
      { label: 'Copy link', leftIcon: <IconLinkM aria-hidden style={ICON_STYLE} /> },
      { label: 'Share link', rightIcon: <IconTwitterFill aria-hidden style={ICON_STYLE} /> },
    ],
  },
  update: { ...TEXT, type: 'update', dotCount: 6 },
  slot: { type: 'slot' },
};

export default function ModalPreviewPage() {
  const [openType, setOpenType] = useState<ModalType | null>(null);
  const [showDisclosureButton, setShowDisclosureButton] = useState(true);
  const [closeOnOverlayClick, setCloseOnOverlayClick] = useState(true);
  const [closeOnEscape, setCloseOnEscape] = useState(true);
  const [confirmOpen, setConfirmOpen] = useState(false);

  return (
    <main
      style={{
        minHeight: '100vh',
        backgroundColor: colors.semantic.theme.background.surface.neutral,
        color: textBase.primary,
        padding: spacing.scale['24'],
        fontFamily: typography.scale.bodyM.medium.fontFamily,
      }}
    >
      <section style={{ maxWidth: spacing.scale['1440'], marginInline: 'auto', display: 'grid', gap: spacing.scale['24'] }}>
        <header style={{ display: 'grid', gap: spacing.scale['8'] }}>
          <h1
            style={{
              margin: spacing.scale['0'],
              fontFamily: typography.scale.h3.bold.fontFamily,
              fontSize: typography.scale.h3.bold.fontSize,
              fontWeight: typography.scale.h3.bold.fontWeight,
              lineHeight: `${typography.scale.h3.bold.lineHeight}px`,
            }}
          >
            Modal Preview
          </h1>
          <p style={{ ...captionStyle }}>Figma node 2534:54220 — 6 types. Open buttons show the real overlay dialog.</p>
        </header>

        <div style={{ display: 'grid', gap: spacing.scale['12'] }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.scale['16'], alignItems: 'center' }}>
            <label>
              <input
                type="checkbox"
                checked={showDisclosureButton}
                onChange={(event) => setShowDisclosureButton(event.target.checked)}
              />{' '}
              Show disclosure button
            </label>
            <label>
              <input
                type="checkbox"
                checked={closeOnOverlayClick}
                onChange={(event) => setCloseOnOverlayClick(event.target.checked)}
              />{' '}
              Close on overlay click
            </label>
            <label>
              <input type="checkbox" checked={closeOnEscape} onChange={(event) => setCloseOnEscape(event.target.checked)} />{' '}
              Close on Esc
            </label>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: spacing.scale['8'] }}>
            {TYPES.map(({ type, label }) => (
              <Button key={type} variant="secondary" size="sm" onClick={() => setOpenType(type)}>
                Open {label}
              </Button>
            ))}
            <Button variant="primary" size="sm" onClick={() => setConfirmOpen(true)}>
              Open custom (Korean)
            </Button>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${spacing.scale['360']}px), 1fr))`,
            gap: spacing.scale['24'],
            alignItems: 'start',
          }}
        >
          {TYPES.map(({ type, label, height }) => (
            <div
              key={type}
              style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['8'], justifyItems: 'center' }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                <ModalFit>
                  <Modal {...SAMPLES[type]} inline showDisclosureButton={showDisclosureButton} />
                </ModalFit>
              </div>
              <span style={captionStyle}>
                Type={label} · Figma {height}px
              </span>
            </div>
          ))}
        </div>

        <div style={{ display: 'grid', gap: spacing.scale['12'] }}>
          <h2 style={sectionTitleStyle}>Composition examples</h2>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(auto-fill, minmax(min(100%, ${spacing.scale['360']}px), 1fr))`,
              gap: spacing.scale['24'],
              alignItems: 'start',
            }}
          >
            <div
              style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['8'], justifyItems: 'center' }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                <ModalFit>
                  <Modal
                    inline
                    headline="변경사항을 저장할까요?"
                    description="저장하지 않고 나가면 작성한 내용이 사라집니다."
                    primaryAction={{ label: '저장' }}
                    secondaryAction={{ label: '취소' }}
                    closeButtonLabel="닫기"
                  />
                </ModalFit>
              </div>
              <span style={captionStyle}>info · Korean copy</span>
            </div>
            <div
              style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['8'], justifyItems: 'center' }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                <ModalFit>
                  <Modal inline headline="알림" description={null} secondaryAction={null} primaryAction={{ label: '확인' }} />
                </ModalFit>
              </div>
              <span style={captionStyle}>info · description={'{null}'} · secondaryAction={'{null}'}</span>
            </div>
            <div
              style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: spacing.scale['8'], justifyItems: 'center' }}
            >
              <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>
                <ModalFit>
                  <Modal inline type="slot" aria-label="Custom slot">
                    <div
                      style={{
                        display: 'grid',
                        gap: spacing.scale['8'],
                        padding: spacing.scale['16'],
                        borderStyle: 'solid',
                        borderWidth: border.width['1'],
                        borderColor: colors.semantic.theme.border.base.divider,
                        borderRadius: radius.scale.xl,
                      }}
                    >
                      <span style={sectionTitleStyle}>Custom content</span>
                      <span style={captionStyle}>Children replace the Slot placeholder.</span>
                    </div>
                  </Modal>
                </ModalFit>
              </div>
              <span style={captionStyle}>slot · children</span>
            </div>
          </div>
        </div>
      </section>

      {openType ? (
        <Modal
          {...SAMPLES[openType]}
          open
          onOpenChange={(next) => {
            if (!next) setOpenType(null);
          }}
          showDisclosureButton={showDisclosureButton}
          closeOnOverlayClick={closeOnOverlayClick}
          closeOnEscape={closeOnEscape}
          aria-label={openType === 'slot' ? 'Slot modal' : undefined}
        />
      ) : null}

      <Modal
        open={confirmOpen}
        onOpenChange={setConfirmOpen}
        headline="변경사항을 저장할까요?"
        description="저장하지 않고 나가면 작성한 내용이 사라집니다."
        primaryAction={{ label: '저장', onClick: () => setConfirmOpen(false) }}
        secondaryAction={{ label: '취소', onClick: () => setConfirmOpen(false) }}
        closeButtonLabel="닫기"
        showDisclosureButton={showDisclosureButton}
        closeOnOverlayClick={closeOnOverlayClick}
        closeOnEscape={closeOnEscape}
      />
    </main>
  );
}
