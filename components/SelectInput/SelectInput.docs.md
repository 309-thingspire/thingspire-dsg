# SelectInput

## Purpose
`SelectInput`은 Figma `Select Input` 컴포넌트(`Size`, `Target`, `Type`, `State`)를 코드로 반영한 선택 입력 컴포넌트입니다.

Single Source of Truth:
- `style-tokens.ts`

## Token Usage
아래 토큰만 사용합니다.

### Colors
- `colors.primitive.palette.base.white`
- `colors.primitive.palette.base.transparent`
- `colors.primitive.palette.gray.1`
- `colors.primitive.palette.gray.1a`
- `colors.primitive.palette.gray.2`
- `colors.primitive.palette.gray.2a`
- `colors.primitive.palette.gray.3`
- `colors.primitive.palette.gray.4`
- `colors.primitive.palette.blue.2`
- `colors.primitive.palette.blue.3`
- `colors.primitive.palette.blue.11`
- `colors.primitive.palette.orange.3`
- `colors.primitive.palette.orange.4`
- `colors.primitive.palette.red.2`
- `colors.primitive.palette.red.3`
- `colors.primitive.palette.red.4`
- `colors.primitive.palette.red.5`
- `colors.primitive.palette.red.6`
- `colors.primitive.palette.red.11`
- `colors.primitive.palette.purple.2`
- `colors.primitive.palette.purple.3`
- `colors.primitive.palette.purple.4`
- `colors.semantic.theme.border.action.focusLight` (focus border)
- `colors.primitive.palette.purple.11`
- `colors.semantic.theme.text.base.staticDark`
- `colors.semantic.theme.text.base.staticDarkSecondary`
- `colors.semantic.theme.text.base.staticDarkTertiary`
- `colors.semantic.theme.text.base.staticDarkQuaternary`
- `colors.semantic.theme.text.status.destructive`

### Typography
- `typography.scale.captionL.regular`
- `typography.scale.captionL.medium`
- `typography.scale.captionM.regular`
- `typography.scale.captionM.medium`
- `typography.scale.captionS.medium`

### Spacing / Sizing
- `spacing.scale.0`
- `spacing.scale.2`
- `spacing.scale.4`
- `spacing.scale.6`
- `spacing.scale.8`
- `spacing.scale.10`
- `spacing.scale.12`
- `spacing.scale.16`
- `spacing.scale.20`
- `spacing.scale.40`
- `spacing.scale.48`
- `spacing.scale.24`
- `spacing.scale.144`
- `spacing.scale.320`
- `spacing.primitive.3`

### Radius / Border / Shadow
- `radius.scale.xs`
- `radius.scale.sm`
- `radius.scale.md`
- `radius.scale.lg`
- `radius.scale.xl`
- `radius.scale.full`
- `border.width.0`
- `border.width.1`
- `border.width.2`
- `shadows.elevation.xs.css`
- `shadows.elevation.lg.css`
- `shadows.focusRing.light.css`
- `shadows.focusRing.lightDestructive.css`

### Reused Component Token Usage
- Multi-select dropdown row의 체크 UI는 `Checkbox`(size `sm`)와 같은 모양으로 그립니다. 토큰도 같습니다: `background.checkbox.default/checked`, `border.action.normal`, `text.button.primary`.
- row 자체가 `role="option"` 버튼이므로 체크 UI는 `Checkbox` 컴포넌트(버튼)를 넣지 않고 `aria-hidden` 장식 요소로 렌더링합니다. 버튼 안에 버튼을 넣으면 HTML 규칙 위반이고 hydration 오류가 납니다. 선택 상태는 option의 `aria-selected`로 전달됩니다.

## Variants
- `size`: `md | sm`
- `target`: `default | destructive`
- `type`: `default | multi-select | avatar`
- `state`: `default | hover | filled | focus | disabled`

## Behavior
- `state`를 전달하면 해당 시각 상태를 강제합니다.
- `state` 미전달 시 hover/focus/value 기반으로 자동 상태를 계산합니다.
- `state="focus"`를 직접 전달하면 Figma focus variant처럼 dropdown panel이 열린 모습으로 그립니다. 실제 포커스만으로는 열리지 않습니다.
- 열기: trigger 클릭, `Enter`, `Space`, `↑`, `↓`.
- 닫기: trigger 다시 클릭, `Esc`, 바깥 누르기, `Tab`으로 나가기, 단일 선택에서 항목 선택.
- 열린 동안 `↑` `↓` `Home` `End`로 항목을 옮기고 `Enter`나 `Space`로 고릅니다. 포커스는 trigger에 남습니다.
- `open`을 전달하면 그 값을 따르고, 열고 닫는 요청은 `onOpenChange`로만 알립니다.
- `type=default | avatar`: 단일 선택, 아이템 선택 시 패널 닫힘.
- `type=multi-select`: 다중 선택 토글, 패널 유지.
- `name`을 주면 선택한 아이템의 `id`를 폼과 함께 전송합니다. `multi-select`는 고른 아이템마다 하나씩, `items` 순서로 전송합니다. 선택한 것이 없거나 `disabled`면 전송하지 않습니다. 필수 선택(`required`) 검사는 지원하지 않습니다.
- `target=destructive`는 border/helper/filled text가 destructive 계열로 변경됩니다.
- 너비는 부모를 채웁니다(`width: 100%`, 최소 `spacing.scale.144`, 최대값 없음). 폭은 감싸는 요소에서 정합니다.
- 메뉴 패널은 최대 `spacing.scale.320` 높이에서 세로 스크롤됩니다. 네이티브 스크롤바는 숨기고(`scrollbar-width: none`) 직접 그린 thumb(4px, `background.surface.neutralSubtle`)가 스크롤 위치·비율을 따라갑니다 — 스크롤바는 하나만 보입니다. 내용이 넘치지 않으면 thumb는 표시되지 않습니다.
- 메뉴는 가로로 스크롤되지 않습니다(`overflow-x: hidden`). 긴 label과 supportText는 한 줄로 이어지고 끝이 말줄임표(…)로 잘립니다. 트리거에 표시되는 선택값도 같습니다.

## Accessibility Notes
- Trigger: `button` + `role="combobox"` + `aria-haspopup="listbox"` + `aria-expanded` + `aria-controls`. 옮긴 항목은 `aria-activedescendant`로 알립니다.
- 이름은 보이는 `label`입니다. `triggerAriaLabel`을 전달하면 그 값이 우선합니다. `showLabel={false}`면 `label` 값을 이름으로 씁니다.
- helper 텍스트는 `aria-describedby`로 연결되고, `target=destructive`면 `aria-invalid`가 붙습니다.
- `ref`는 trigger `<button>`을 가리킵니다.
- Dropdown: `role="listbox"`, multi-select 시 `aria-multiselectable`
- Option row: `role="option"` + `aria-selected`
- `disabled` 상태에서 trigger/option 상호작용을 차단합니다.

## Token Verification
- 모든 컬러, 타이포그래피, spacing, radius, border, shadow는 `style-tokens.ts` 경로 값만 참조합니다.
- 하드코딩된 컬러/간격 값 없이 토큰 매핑으로 구현했습니다.

## 0.2.0에서 바뀐 점
- `items`가 비어 있으면 `emptyText`(기본 `No options`)를 보여 줍니다. 0.1.x에서는 견본 이름 7개가 나왔습니다.
- 여러 개를 고르면 칩에 이름 전체가 나옵니다. 0.1.x에서는 첫 낱말만 나왔습니다.
- 메뉴를 화면 맨 위 층에 띄워 `overflow: hidden`인 영역 안에서도 잘리지 않습니다.
- 보조 글자색이 `text.base.tertiary`에서 `text.base.secondary`로 바뀌었습니다.

## Usage Examples
```tsx
import { SelectInput } from './SelectInput';

const sites = [
  { id: 'seoul', label: 'Seoul' },
  { id: 'busan', label: 'Busan' },
];

export function Example() {
  return (
    <>
      <SelectInput
        type="default"
        size="md"
        target="default"
        label="Site"
        items={sites}
      />

      <SelectInput
        type="multi-select"
        size="md"
        target="destructive"
        state="focus"
        label="Sites"
        items={sites}
        selectedIds={['seoul', 'busan']}
      />

      <SelectInput
        type="avatar"
        size="sm"
        target="default"
        items={sites}
        state="disabled"
      />
    </>
  );
}
```
