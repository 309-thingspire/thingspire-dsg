# LinkButton

## Purpose
`LinkButton`는 텍스트 기반 액션 링크 컴포넌트입니다. 구현 기준은 Figma MCP 노드 `1284:20543`(Link Button variant set)이며, `Target / Size / State` 조합을 그대로 반영합니다.

## Token Usage (explicit)
모든 스타일 값은 저장소 루트의 `style-tokens.ts`에서만 참조합니다. 기본 아이콘은 `IconScan2Line`(lead)과 `IconArrowRightLine`(tail)을 슬롯 크기(md 20 / sm 16)로 씁니다.

### Container/Layout tokens
- `spacing.scale.0`
- `spacing.scale.4`
- `spacing.scale.6`
- `spacing.scale.16`
- `spacing.scale.20`
- `radius.scale.xs`
- `border.width.0`
- `border.width.1`
- `border.color.theme.action.focus`
- `shadows.focusRing.light.css`
- `colors.primitive.palette.base.transparent`

### Typography tokens
- `typography.scale.bodyS.medium` (`md`)
- `typography.scale.captionL.medium` (`sm`)

### Text/Icon color tokens
모두 `colors.semantic.theme` 토큰이라 light/dark 테마를 따라갑니다.

- default 텍스트: `text.base.primary` / hover `text.base.secondary` / disabled `text.base.quaternary`
- default 아이콘: `icon.base.secondary` / disabled `icon.base.quaternary`
- destructive 텍스트: `text.status.destructive` / hover `text.status.destructiveSecondary` / disabled `text.status.destructiveTertiary`
- destructive 아이콘: `icon.status.destructiveSecondary` / disabled `icon.status.destructiveTertiary`

> destructive disabled는 Figma의 `red.6a`(40%)와 같은 값의 semantic 토큰이 없어 가장 가까운 `destructiveTertiary`(light 30%, dark 40%)를 씁니다.

### Badge tokens (through `Badge` component)
- `Badge` component uses `style-tokens.ts` only (size/color/stroke/typography/radius/padding)
- 추가 override token: `colors.semantic.theme.border.base.destructive` (destructive enabled badge border)

## Variants
- `target`: `default | destructive`
- `size`: `sm | md`
- `state`: `default | hover | focus | disabled` (`forceState` prop)
- visibility options:
  - `showLeadIcon`
  - `showTailIcon`
  - `showBadge`
- content options:
  - `leadIcon`
  - `tailIcon`
  - `badge` (custom node)
  - `badgeLabel`

## Behavior
- 상태 우선순위: `disabled` > `forceState` > 실제 `focus/hover` > `default`
- Focus state:
  - 1px focus border (`border.color.theme.action.focus`)
  - focus ring (`shadows.focusRing.light.css`)
- Disabled state:
  - `href` 제거
  - 클릭 차단
  - `aria-disabled=true`
  - `tabIndex=-1`
- Hover/Focus는 텍스트 underline 없이 Figma 스펙 색상만 반영
- Transition 토큰이 Figma에서 제공되지 않아 별도 transition 미적용

## Accessibility Notes
- semantic element: `<a>`
- `aria-disabled` 제공
- disabled일 때 키보드 포커스 진입 차단 (`tabIndex=-1`)
- 아이콘 슬롯은 장식용 (`aria-hidden`)

## Usage Examples
```tsx
import { LinkButton } from '@309-thingspire/dsg';

export function Example() {
  return (
    <>
      <LinkButton target="default" size="md" href="#">Button</LinkButton>

      <LinkButton
        target="destructive"
        size="sm"
        forceState="focus"
        showLeadIcon
        showTailIcon
        showBadge
        badgeLabel="16"
        href="#"
      >
        Button
      </LinkButton>

      <LinkButton target="destructive" size="md" disabled forceState="disabled" href="#">
        Button
      </LinkButton>
    </>
  );
}
```
