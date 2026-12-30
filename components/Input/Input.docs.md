# Input

## Purpose
`Input`은 Figma `Input` 컴포넌트(`Type`, `Size`, `Target`, `State`)를 코드로 반영한 텍스트 입력 컴포넌트입니다.

Single Source of Truth:
- `style-tokens.ts`

## Token Usage
아래 토큰만 사용합니다.

### Colors
- `colors.primitive.palette.base.white`
- `colors.primitive.palette.base.transparent`
- `colors.primitive.palette.gray.1`
- `colors.primitive.palette.gray.2`
- `colors.primitive.palette.gray.3`
- `colors.primitive.palette.gray.4`
- `colors.semantic.theme.border.action.focusLight` (focus border)
- `colors.primitive.palette.red.4`
- `colors.primitive.palette.red.5`
- `colors.primitive.palette.red.6`
- `colors.semantic.theme.text.base.staticDark`
- `colors.semantic.theme.text.base.staticDarkSecondary`
- `colors.semantic.theme.text.base.staticDarkTertiary`
- `colors.semantic.theme.text.base.staticDarkQuaternary`
- `colors.semantic.theme.text.status.destructive`

### Typography
- `typography.scale.captionL.regular`
- `typography.scale.captionL.medium`

### Spacing
- `spacing.scale.0`
- `spacing.scale.2`
- `spacing.scale.4`
- `spacing.scale.8`
- `spacing.scale.10`
- `spacing.scale.12`
- `spacing.scale.16`
- `spacing.scale.20`
- `spacing.scale.144`

### Radius / Border / Shadow
- `radius.scale.0`
- `radius.scale.sm`
- `radius.scale.lg`
- `radius.scale.xl`
- `border.width.0`
- `border.width.1`
- `shadows.elevation.xs.css`
- `shadows.focusRing.light.css`
- `shadows.focusRing.lightDestructive.css`

## Variants
- `type`: `default | external | button`
- `size`: `md | xs`
- `target`: `default | destructive`
- `state`: `default | hover | focus | filled | disabled`

## Behavior
- `state`를 전달하면 지정한 시각 상태를 강제 적용합니다.
- `state` 미전달 시 `hover/focus/value`에 따라 자동 상태를 계산합니다.
- `target=destructive`에서 helper 텍스트/아이콘은 destructive 스타일로 변경됩니다.
- `type=button`은 우측 액션 버튼 영역을 포함하고 `onButtonClick`을 제공합니다.
- `type=external`은 좌측 외부 프리픽스 영역(`externalLabel`)을 포함합니다.
- 너비는 부모를 채웁니다(`width: 100%`, 최소 `spacing.scale.144`). 폭은 감싸는 요소(폼 컬럼, 그리드 셀)에서 정합니다.
- `htmlType`은 내부 `<input>`의 네이티브 `type`입니다 (`password`, `email` 등). `type`은 Figma variant 축이라 이름이 다릅니다 (Button의 `htmlType`과 같은 규칙). 미지정 시 기존처럼 text.
- `name`, `form`, `autoComplete`, `autoFocus`, `inputMode`, `required`, `readOnly`, `minLength`, `maxLength`, `pattern`, `min`, `max`, `step`은 내부 `<input>`에 전달됩니다. `name`을 주면 폼을 제출할 때 값이 함께 전송됩니다. `id`, `className`, `style`과 나머지 속성은 바깥 요소에 붙습니다.

## Accessibility Notes
- 실제 `<input>` 요소를 사용합니다.
- `disabled` 상태에서 입력/버튼 상호작용을 차단합니다.
- 포커스 시 Figma focus ring(`light`, `lightDestructive`)을 적용합니다.
- 보이는 `label`은 `<label>`로 입력칸과 연결되어 이름이 됩니다. `inputAriaLabel`을 전달하면 그 값이 우선합니다. `showLabel={false}`면 `label` 값을 이름으로 씁니다.
- helper 텍스트는 `aria-describedby`로 연결되고, `target=destructive`면 `aria-invalid`가 붙습니다.
- `ref`는 내부 `<input>`을 가리킵니다.

## Token Verification
- 컬러, 타이포그래피, 간격, radius, border, shadow는 `style-tokens.ts` 참조값만 사용합니다.
- Figma 상태별 보더/포커스/헬퍼 컬러는 토큰 값으로 매핑되어 하드코딩을 피합니다.

## 0.2.0에서 바뀐 점
- 넘기지 않은 글자와 아이콘은 그리지 않습니다. 0.1.x에서는 Figma 견본 문구가 그대로 나왔습니다.
- `optionalLabel`, `helperText`, 앞뒤 선택 상자, 배지는 값을 넘겼을 때만 나옵니다.
- 보조 글자색이 `text.base.tertiary`에서 `text.base.secondary`로 바뀌었습니다.
- 아이콘 색이 다크 테마를 따릅니다.

## Usage Examples
```tsx
import { Input } from './Input';

export function Example() {
  return (
    <>
      <Input
        type="default"
        size="md"
        target="default"
        placeholder="Placeholder"
      />

      <Input
        type="button"
        size="xs"
        target="destructive"
        state="focus"
        value="Filled text"
        onButtonClick={() => {
          // action
        }}
      />

      <Input
        type="external"
        size="md"
        externalLabel="Company"
        state="disabled"
      />
    </>
  );
}
```
