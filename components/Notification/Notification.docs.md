# Notification

## Purpose
`Notification`은 Figma MCP 노드 `2066:51710`을 기준으로 구현된 인라인 알림 컴포넌트입니다.

- Variant 축: `size(md|sm)` × `status(info|warning|destructive|success)`
- 구조: `Lead Icon + Content + Tail Icon`
- `md`에서만 `description`과 `actions`가 렌더링됩니다.

Single Source of Truth:
- 저장소 루트의 `style-tokens.ts`

## Token Usage
아래 토큰만 사용합니다.

### Colors
`colors.semantic.theme` 토큰이라 light/dark 테마를 따라갑니다.

- 컨테이너: `background.surface.default`, 테두리 `border.base.neutral`
- 제목 / 설명: `text.base.primary` / `text.base.secondary`
- lead 아이콘: `icon.status.info` / `warning` / `destructive` / `success`
- 닫기 아이콘: `icon.base.secondary`
- 닫기 버튼 배경·테두리: `colors.primitive.palette.base.transparent`

### Typography
- `typography.scale.bodyS.medium`
- `typography.scale.captionL.regular`

### Spacing
- `spacing.scale.0`
- `spacing.scale.1`
- `spacing.scale.2`
- `spacing.scale.4`
- `spacing.scale.8`
- `spacing.scale.12`
- `spacing.scale.16`
- `spacing.scale.20`
- `spacing.scale.400`

### Radius / Border / Shadow
- `radius.scale.xs`
- `radius.scale.xl`
- `border.width.0`
- `border.width.1`
- `shadows.tooltip.sm.css`

### Composed Components
- `Button` (`variant=primary|secondary`, `size=xs`)의 토큰 기반 스타일 재사용
- 아이콘: `IconErrorWarningFill`, `IconCloseFill` (`../icons`, 20px, 색은 위 토큰)

## Variants
- `size`: `md | sm`
- `status`: `info | warning | destructive | success`

## Behavior
- 상태 축 검증:
  - Notification 자체의 `hover/focus/disabled` variant 축은 Figma에 정의되지 않았습니다.
- 렌더링 규칙:
  - `size=md`: `title + description + actions`
  - `size=sm`: `title`
- 슬롯/토글:
  - `showLeadIcon`, `showTailIcon`, `showActions`
  - `leadIcon`, `tailIcon`, `primaryAction`, `secondaryAction` 커스텀 슬롯 지원
- 액션:
  - 기본 액션은 `Button` 컴포넌트를 사용
  - `onPrimaryActionClick`, `onSecondaryActionClick`, `onDismiss` 콜백 지원
- Transition:
  - Figma에서 Notification 전용 transition 토큰이 정의되지 않아 별도 transition은 적용하지 않았습니다.

## Accessibility Notes
- `status`/`info` 상태는 `role="status"`, `aria-live="polite"`
- `warning`/`destructive` 상태는 `role="alert"`, `aria-live="assertive"`
- 루트에 `aria-atomic="true"`를 적용해 메시지 변경을 일관되게 전달
- 닫기 아이콘은 `onDismiss`가 있을 때만 실제 `<button>`으로 렌더링

## Usage Examples
```tsx
import { Notification } from '@309-thingspire/dsg';

export function Example() {
  return (
    <>
      <Notification
        size="md"
        status="info"
        title="Title"
        description="Description"
        onPrimaryActionClick={() => console.log('primary')}
        onSecondaryActionClick={() => console.log('secondary')}
        onDismiss={() => console.log('dismiss')}
      />

      <Notification
        size="sm"
        status="destructive"
        title="Failed to save"
        showActions={false}
      />
    </>
  );
}
```
