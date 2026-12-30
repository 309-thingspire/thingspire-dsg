# InfoCard

사이드바 하단의 안내/업그레이드 카드. Figma `Sidebar Items > Info Card` 컴포넌트 세트.

## Variants
- `type=lg`: warning surface (`orange.1`) — lead icon + label + caption + secondary 버튼 + ghost 버튼 + 우상단 close
- `type=sm`: success surface (`green.1`) — `ProgressBar` (vertical, green) + secondary 버튼 2개

## Token Usage

### Background
- `colors.primitive.palette.orange.1`
- `colors.primitive.palette.green.1`

### Text
- `colors.primitive.palette.gray.13`
- `colors.primitive.palette.gray.9a`

### Layout
- `spacing.scale.4`
- `spacing.scale.6`
- `spacing.scale.8`
- `spacing.scale.12`
- `spacing.scale.16`
- `spacing.scale.36`
- `spacing.scale.248`
- `spacing.scale.280`
- `radius.scale.lg`

### Typography
- `typography.scale.captionL.medium`
- `typography.scale.captionL.regular`

## Behavior
- `type=lg` 의 close 아이콘 클릭 시 `onClose`
- `type=sm` 의 ProgressBar 는 `progressValue` (0-100), `progressState` ('15 days left') 로 라벨 커스텀
- 카드 내부 패딩: `type=lg` 상하좌우 `spacing.scale.16`, `type=sm` 상 `spacing.scale.12` / 좌우·하 `spacing.scale.16` (longhand로만 지정 — `padding` shorthand와 `undefined` longhand를 섞으면 React가 상하 패딩을 지웁니다)

## 0.2.0에서 바뀐 점
- 넘기지 않은 글자와 아이콘은 그리지 않습니다. 0.1.x에서는 Figma 견본 문구가 그대로 나왔습니다.
- 닫기 버튼은 `onClose`를 넘기거나 `showCloseButton`을 켰을 때만 나옵니다.
- `sm`에서 버튼 글자를 `Upgrade`로 바꿔 그리지 않습니다.
