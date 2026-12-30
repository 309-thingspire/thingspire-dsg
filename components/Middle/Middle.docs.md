# Middle

사이드바 중간 영역 합성. Figma `Sidebar Items > Middle` 컴포넌트.

각 block = `Additional(caption)` 헤더 + `CellItem` 다수. 데이터 주도 (`blocks` 배열).

## Token Usage
- `spacing.scale.16`
- `spacing.scale.24`
- `spacing.primitive.256`

## Behavior
- `blocks` 미제공 시 아무것도 그리지 않음
- `onItemClick(blockId, itemId)` 콜백으로 행 클릭 처리

## 0.2.0에서 바뀐 점
- `blocks`를 넘기지 않으면 아무것도 그리지 않습니다.
