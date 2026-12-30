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
- brand 텍스트 · 아이콘: `text.brand` / disabled `text.base.quaternary` · `icon.base.quaternary`

> destructive disabled는 Figma의 `red.6a`(40%)와 같은 값의 semantic 토큰이 없어 가장 가까운 `destructiveTertiary`(light 30%, dark 40%)를 씁니다.

### Badge tokens (through `Badge` component)
- `Badge` component uses `style-tokens.ts` only (size/color/stroke/typography/radius/padding)
- 추가 override token: `colors.semantic.theme.border.base.destructive` (destructive enabled badge border)

## Variants
- `target`: `default | destructive | brand`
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
- `underline`: 모든 상태에서 옅은 1px 밑줄(Hover에서 진하게)
- `htmlType`: `href`가 없을 때 그리는 `<button>`의 type (기본 `button`)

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
- default · destructive의 Hover/Focus는 텍스트 underline 없이 Figma 스펙 색상만 반영
- `target="brand"`: 글자 · 아이콘 모두 `text.brand`. hover 때는 색을 바꾸지 않고 밑줄을 그립니다.
- `underline`: 모든 상태에서 1px 밑줄(`border.width.1`, 간격 `spacing.primitive.3`). 평소에는 글자색 35%로 옅게, Hover에서 글자색 그대로 진하게 그립니다. 본문 문장 안 링크처럼 색만으로 링크가 구분되지 않을 때 씁니다.
- `href`가 없으면 `<button>`으로 그립니다(type은 `htmlType`, 기본 `button`). 화면 안 동작(패널 열기, 더 보기 등)용입니다. 예전에는 `href="#"`을 넣어 누를 때 페이지가 맨 위로 가고 주소 끝에 `#`이 붙었습니다. disabled면 native `disabled` 속성을 씁니다.
- Transition 토큰이 Figma에서 제공되지 않아 별도 transition 미적용

## Accessibility Notes
- semantic element: `href`가 있으면 `<a>`, 없으면 `<button>`
- `aria-disabled` 제공
- disabled일 때 키보드 포커스 진입 차단 (`tabIndex=-1`)
- 아이콘 슬롯은 장식용 (`aria-hidden`)

## 0.2.0에서 바뀐 점
- `destructive`의 글자색과 마우스를 올렸을 때의 색을 진하게 했습니다.
- `children`을 넘기지 않으면 글자를 그리지 않습니다.
- `ref`를 받습니다.
- 초점 테두리는 키보드로 이동했을 때만 나옵니다.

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
