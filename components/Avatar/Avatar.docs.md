# Avatar

## Purpose
`Avatar`는 사용자 식별 영역을 위한 원형 Avatar 컴포넌트입니다.  
Figma MCP 기준 노드: `554:6410` (`Avatar` Variant Set)

> 이전 309-design-library에서 `Avarta`(오타)로 만들었던 컴포넌트를 `Avatar`로 이름을 바꿔 옮겼습니다.

지원 타입:
- `userpic`: 실제 프로필 이미지
- `empty`: 이미지가 없을 때의 플레이스홀더
- `initials`: 이니셜 텍스트
- `icon`: 아이콘 기반 아바타

## Variants (Figma Component Properties)
- `type`
  - `userpic | empty | initials | icon`
- `size`
  - `2xl | xl | lg | md | sm | xs`
- `theme` (`initials`, `icon` 전용)
  - `subtle | accent`
- `color` (`initials`, `icon` 전용)
  - `grey | blue | green | orange | red | purple`

보조 요소:
- `showStatus`: 우하단 status 점
- `showNotification`: 우상단 notification 점

## Visual Validation Summary
- Size 검증
  - 컨테이너: `64 / 56 / 48 / 40 / 32 / 20`
  - 아이콘: `32 / 24 / 24 / 20 / 16 / 12`
  - 배지: `16 / 14 / 12 / 10 / 8 / 5`
- Padding 검증
  - 컨테이너 내부 패딩 없음(중앙 정렬)
- Alignment 검증
  - 본문 콘텐츠(이니셜/아이콘)는 정중앙 정렬
  - 배지는 `status=bottom-right`, `notification=top-right`
  - 배지 보더 두께: `xs=1.5`, 그 외 `2`

## Behavioral Validation Summary
- Interaction states (hover/focus/disabled)
  - Figma Variant 축에 해당 상태가 정의되어 있지 않음
  - 따라서 컴포넌트는 상태별 시각 전환을 추가하지 않고 기본 시각을 유지
- Transition logic
  - Figma에 명시된 transition 없음
- Accessibility behavior
  - `decorative=true`면 `aria-hidden` 처리
  - 비장식 모드에서 `initials/icon/empty`는 `role="img"` + `aria-label`
  - `userpic/empty`에 이미지 src가 있을 때는 `img alt` 우선 사용

## Token Usage (style-tokens.ts only)
색은 모두 `colors.semantic.theme` 토큰이라 light/dark 테마를 따라갑니다. light 값은 Figma 팔레트 단계(2 / 8 / 11, gray 5a / 9a)와 같습니다.

- Color — 배경
  - subtle: `background.accent.{gray,blue,green,orange,red,purple}Subtle`
  - accent: `background.accent.{gray,blue,green,orange,red,purple}Accent`
  - 이미지 없는 userpic / empty: `background.accent.graySubtle`
  - 이미지가 있을 때: `colors.primitive.palette.base.transparent`
- Color — 이니셜 / 아이콘
  - subtle 이니셜: `text.base.quaternary`(grey), `text.accent.{blue,green,orange,red,purple}`
  - subtle 아이콘: `icon.base.secondary`(grey), `icon.accent.{blue,green,orange,red,purple}`
  - accent: `text.base.staticWhite`, `icon.base.staticWhite`
  - 플레이스홀더 아이콘: `icon.base.secondary`
- Color — 상태 점
  - status: `background.accent.greenAccent`
  - notification: `background.accent.redAccent`
  - 점 테두리: `background.surface.default` (어느 테마에서도 표면이 뚫린 것처럼 보이도록)
- Spacing / Sizing
  - `spacing.scale.0`
  - `spacing.scale.2`
  - `spacing.scale.8`
  - `spacing.scale.10`
  - `spacing.scale.12`
  - `spacing.scale.14`
  - `spacing.scale.16`
  - `spacing.scale.20`
  - `spacing.scale.24`
  - `spacing.scale.32`
  - `spacing.scale.40`
  - `spacing.scale.48`
  - `spacing.scale.56`
  - `spacing.scale.64`
  - `spacing.primitive.3`
  - `spacing.primitive.5`
- Radius / Border
  - `radius.scale.full`
  - `border.width.2`
- Typography
  - `typography.scale.bodyL.medium`
  - `typography.scale.bodyM.medium`
  - `typography.scale.bodyS.medium`
  - `typography.scale.captionL.medium`
  - `typography.scale.captionM.medium`

## Behavior
- `type=userpic`:
  - `src`가 있으면 이미지 렌더링
  - `src`가 없으면 기본 아이콘 플레이스홀더
- `type=empty`:
  - `src`가 있으면 이미지 렌더링
  - `src`가 없으면 subtle 기반 플레이스홀더
- `type=initials`:
  - 이니셜 텍스트를 렌더링 (`max 2`)
- `type=icon`:
  - `icon`이 전달되면 커스텀 렌더링
  - 미전달 시 기본 `user-3-line` 아이콘 (`IconUser3Line`, 크기·색은 Avatar가 지정)
  - 이전 버전의 `iconName`(공개 경로의 SVG를 마스크로 읽던 방식)은 npm 패키지에서 동작하지 않아 제거했습니다. 다른 아이콘은 `icon={<IconStarLine />}`처럼 전달합니다.

## Accessibility Notes
- 장식용일 경우 `decorative`를 `true`로 설정
- 의미 있는 아바타일 경우 `ariaLabel` 또는 `alt`를 제공
- `showStatus/showNotification` 점은 시각 보조 요소로 `aria-hidden`

## 0.2.0에서 바뀐 점
- `showStatus`와 `showNotification`의 기본값이 `false`입니다.
- `initials`가 비어 있으면 글자를 그리지 않습니다(0.1.x는 `B`).
- 이니셜 글자색을 다크 테마에서도 읽히는 토큰(`text.accent.*Inverted`)으로 바꿨습니다.

## Usage Examples
```tsx
import { Avatar } from '@309-thingspire/dsg';

<Avatar type="initials" size="lg" theme="subtle" color="blue" initials="BK" />
```

```tsx
<Avatar
  type="icon"
  size="md"
  theme="accent"
  color="purple"
  showStatus
  showNotification={false}
/>
```

```tsx
<Avatar
  type="userpic"
  size="xl"
  src="/images/profile.png"
  alt="Brenda Kim profile"
  showStatus
  showNotification
/>
```
