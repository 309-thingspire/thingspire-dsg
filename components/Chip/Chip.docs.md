# Chip

## Purpose
`Chip`은 필터/태그 선택 상태를 표현하는 컴포넌트입니다.  
구현 기준 Figma MCP 노드: `946:12773` (`Type × Size × State × Shape × Selected`).

## Token Usage (explicit)
모든 스타일 값은 저장소 루트의 `style-tokens.ts`에서만 참조합니다. 아이콘은 `IconFilter3Line`, `IconFileTextFill`, `IconCloseLine`(`../icons`)을 슬롯 크기(16 / 20)로 씁니다.

### Layout / Sizing
- `spacing.scale.0`
- `spacing.scale.2`
- `spacing.scale.4`
- `spacing.scale.6`
- `spacing.scale.8`
- `spacing.scale.10`
- `spacing.scale.12`
- `spacing.scale.14`
- `spacing.scale.16`
- `spacing.scale.20`
- `spacing.scale.24`
- `spacing.scale.32`
- `spacing.scale.36`

### Radius / Border / Shadow
- `radius.scale.md`
- `radius.scale.lg`
- `radius.scale.xl`
- `radius.scale.full`
- `border.width.1`
- `shadows.focusRing.light.css`

### Typography
- `typography.scale.captionL.medium`
- `typography.scale.captionM.medium`

### Color
모두 `colors.semantic.theme` 토큰이라 light/dark 테마를 따라갑니다.

- 배경: `background.chip.primary` / `primaryHover` / `primaryDisabled`
- 테두리: `border.action.normal` / `hover` / `disabled`, 선택 `border.select.secondary`, 포커스 `border.action.focusLight`
- 라벨: `text.base.primary`, 선택 `text.brand`, disabled `text.base.quaternary`
- 아이콘: `icon.base.secondary`, 선택 `text.brand`, fileIcon `icon.status.info`, 닫기 `text.brand` + opacity 0.5 (Figma의 반투명 보라 5a 대응 — 고정 반투명 라임은 다크 표면에서 거의 안 보여서), disabled `icon.base.quaternary`
- avatar 타입의 원: `background.accent.greenAccent` + `text.base.staticWhite`

> Figma(3월)에서는 선택·포커스가 보라색 브랜드였습니다. 지금은 라이브러리 브랜드가 라임이라 Calendar 선택, SelectInput 포커스와 같은 브랜드 토큰으로 바꿨습니다. 평상시 그림자(`elevation.xs`)도 다른 평면 컨트롤처럼 뺐습니다.

## Variants
- `type`: `default | fileIcon | avatar`
- `size`: `lg | md | sm`
- `shape`: `rounded | pill`
- `state`: `normal | hover | focused | disabled` (`forceState`)
- `selected`: `boolean`
- `showLeadingIcon`: `boolean` (기본 `true`)
- `onDismiss`: 닫기 표시를 따로 누르는 버튼으로 (`dismissAriaLabel`)

## Behavior
- 상태 우선순위: `disabled > forceState > focused > hover > normal`
- `selected=true`일 때:
  - 텍스트를 브랜드 색(`text.brand`)으로 전환
  - trailing close icon 노출
  - border는 `normal/hover`에서 select 계열, `focused`에서는 focus 계열, `disabled`에서는 disabled 계열 적용
- `type=fileIcon`의 leading icon은 enabled 상태에서 blue accent를 유지하고 disabled에서 quaternary로 다운시킵니다.
- `type=avatar`는 avatar 배경/initial 색을 고정하고, 라벨/외곽선만 상태에 맞춰 변화합니다.
- `showLeadingIcon={false}`: 앞 아이콘(필터 · 파일 아이콘, 아바타 원)을 그리지 않습니다. 글자만 있는 칩에 씁니다.
- `onDismiss`: 닫기 표시를 라벨과 다른 버튼으로 그립니다.
  - 라벨을 누르면 `onClick`(예: 조건 편집 열기), 닫기 표시를 누르면 `onDismiss`(칩 지우기)가 실행됩니다.
  - 선택 여부와 관계없이 닫기 표시가 보입니다.
  - 칩은 버튼 두 개를 담은 `<span>`으로 그려지고, `className` · `style`은 이 `<span>`에 붙습니다. 버튼 안에 버튼을 둘 수 없어서입니다.
  - 간격은 한 버튼 칩과 같습니다: `paddingX` · 앞 아이콘 · `gap` · 라벨 · `gap` · 닫기 표시 · `paddingX`.
  - 두 버튼 중 하나에 마우스를 올리거나 포커스가 가면 칩 전체가 hover · focused 모양이 됩니다.
  - 닫기 표시 색: 선택된 칩은 기존과 같이 `text.brand` + opacity 0.5, 선택되지 않은 칩은 `icon.base.secondary`. 닫기 표시에 마우스를 올리면 opacity 1.
- Transition 토큰이 Figma에 정의되지 않아 별도 transition은 적용하지 않았습니다.

## Accessibility Notes
- semantic element: native `<button>`
- `selected` 상태를 `aria-pressed`로 노출
- disabled 시 native `disabled` 속성 사용
- `htmlType`으로 native button type(`button | submit | reset`) 지정 가능
- `onDismiss`가 있으면 닫기 표시가 별도 `<button>`이 되고, 이름은 `dismissAriaLabel`(기본 `'Remove'`)입니다.

## 0.2.0에서 바뀐 점
- `children`을 넘기지 않으면 글자를 그리지 않습니다.
- `ref`를 받습니다.
- 초점 테두리는 키보드로 이동했을 때만 나옵니다.

## Usage Examples
```tsx
import { Chip } from '@309-thingspire/dsg';

export function Example() {
  return (
    <>
      <Chip type="default" size="lg" shape="rounded">
        Label
      </Chip>

      <Chip type="fileIcon" size="md" shape="pill" selected forceState="hover">
        Label
      </Chip>

      <Chip type="avatar" size="sm" shape="rounded" avatarInitial="B" forceState="focused">
        Label
      </Chip>

      <Chip type="default" size="md" shape="rounded" selected forceState="disabled">
        Label
      </Chip>

      {/* 글자만 있는 칩 · 따로 누르는 닫기 버튼 */}
      <Chip showLeadingIcon={false} onClick={openEditor} onDismiss={removeFilter} dismissAriaLabel="Remove filter">
        Status: Open
      </Chip>
    </>
  );
}
```
