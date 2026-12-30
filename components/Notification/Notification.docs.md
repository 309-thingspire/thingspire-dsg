# Notification

## Purpose
`Notification`은 Figma MCP 노드 `2066:51710`을 기준으로 구현된 인라인 알림 컴포넌트입니다.

- Variant 축: `size(md|sm)` × `status(info|warning|destructive|success)`
- 구조: `Lead Icon + Content + Tail Icon`
- `md`에서만 `description`과 `actions`가 렌더링됩니다.
- `floating`(기본 `true`)은 Figma 카드(폭 400, 그림자)입니다. `false`면 그림자 없이 담는 영역의 폭을 채워 페이지 · 패널 안 알림으로 씁니다.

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
- 배치:
  - `floating=true`(기본): 폭 `spacing.scale.400`, `shadows.tooltip.sm.css`
  - `floating=false`: 폭 100%, 그림자 없음
- 내용:
  - `title` · `description`은 글자 외에 요소도 받습니다(툴팁 아이콘, 여러 줄 span 등). 빈 글자 · `null` · `false`면 설명 줄을 그리지 않습니다.
  - `truncateTitle`: 제목 한 줄 말줄임. 기본은 `sm` `true`, `md` `false`
- 슬롯/토글:
  - `showLeadIcon`, `showTailIcon`, `showActions`
  - `leadIcon`, `tailIcon`, `primaryAction`, `secondaryAction` 커스텀 슬롯 지원
- 액션:
  - 기본 액션은 `Button` 컴포넌트를 사용
  - `onPrimaryActionClick`, `onSecondaryActionClick`, `onDismiss` 콜백 지원
  - `sm`에서 `primaryAction` · `secondaryAction`에 요소를 넘기면 줄 끝(닫기 아이콘 앞)에 그립니다. `sm`에서는 기본 버튼(`primaryActionLabel`)을 그리지 않습니다.
- Transition:
  - Figma에서 Notification 전용 transition 토큰이 정의되지 않아 별도 transition은 적용하지 않았습니다.

## Accessibility Notes
- `status`/`info` 상태는 `role="status"`, `aria-live="polite"`
- `warning`/`destructive` 상태는 `role="alert"`, `aria-live="assertive"`
- 루트에 `aria-atomic="true"`를 적용해 메시지 변경을 일관되게 전달
- 닫기 아이콘은 `onDismiss`가 있을 때만 실제 `<button>`으로 렌더링

## 0.2.0에서 바뀐 점
- `title`과 `description`은 넘긴 것만 나옵니다.
- 버튼은 `primaryActionLabel`, `secondaryActionLabel`이나 요소를 넘겼을 때만 나옵니다. 0.1.x에서는 넘기지 않아도 `Button` 두 개가 나왔습니다.
- 닫기 아이콘은 `onDismiss`나 `tailIcon`이 있을 때만 나옵니다.

## Usage Examples
```tsx
import { Button, Notification } from '@309-thingspire/dsg';

export function Example() {
  return (
    <>
      <Notification
        size="md"
        status="info"
        title="Title"
        description="Description"
        primaryActionLabel="Open"
        onPrimaryActionClick={() => console.log('primary')}
        secondaryActionLabel="Later"
        onSecondaryActionClick={() => console.log('secondary')}
        onDismiss={() => console.log('dismiss')}
      />

      <Notification
        size="sm"
        status="destructive"
        title="Failed to save"
        showActions={false}
      />

      {/* 패널 안 한 줄 알림: 그림자 없음 · 폭 100% · 줄바꿈 · 줄 끝 버튼 */}
      <Notification
        size="sm"
        status="warning"
        floating={false}
        truncateTitle={false}
        showTailIcon={false}
        title="Enter a reason before you confirm."
        primaryAction={<Button variant="ghost" size="xs">Open</Button>}
      />
    </>
  );
}
```
