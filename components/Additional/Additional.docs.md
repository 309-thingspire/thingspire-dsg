# Additional

Sidebar 의 그룹 사이에 들어가는 4종 보조 sub-shape (divider / caption / buttonStack / label). Figma `Sidebar Items > Additional` 컴포넌트 세트.

## Token Usage

### Background
- `colors.primitive.palette.base.white`
- `colors.primitive.palette.gray.2`

### Text
- `colors.primitive.palette.gray.9a`

### Layout
- `spacing.scale.0`
- `spacing.scale.2`
- `spacing.scale.4`
- `spacing.scale.6`
- `spacing.scale.8`
- `spacing.scale.16`
- `spacing.scale.280`
- `radius.scale.lg`

### Typography
- `typography.scale.captionM.regular`
- `typography.scale.captionM.medium`

## Variants
- `type`: `divider` / `caption` / `buttonStack` / `label`

## Behavior
- `divider`: 1px hairline (`gray.2`)
- `caption`: 12px regular caption text
- `buttonStack`: secondary `Button` (sm) 두 개를 동등 너비로 배치
- `label`: 좌측 라벨 + 우측 `TailIcon` (sm) 옵션

## 0.2.0에서 바뀐 점
- 넘기지 않은 글자와 아이콘은 그리지 않습니다. 0.1.x에서는 Figma 견본 문구가 그대로 나왔습니다.
- `buttons`를 넘겨야 버튼이 나옵니다.
- `tailIconAriaLabel`로 뒤 아이콘 버튼의 이름을 정합니다.
