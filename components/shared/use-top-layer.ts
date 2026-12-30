import { useEffect, useLayoutEffect, type RefObject } from 'react';

/** `useLayoutEffect` in the browser; nothing on the server, where React 18 would warn about it. */
export const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

type Position = { top: number; left: number; width?: number };

/**
 * Moves an open menu or tooltip to the browser's top layer, so a parent with `overflow: hidden` cannot cut
 * it off. The element stays where it is in the DOM: focus, events and theme variables work as before.
 *
 * `place` gets the anchor's rectangle and the size of the layer, and returns viewport coordinates.
 * Browsers without the Popover API keep the position written in the element's own style.
 */
export function useTopLayer(
  enabled: boolean,
  anchorRef: RefObject<HTMLElement | null>,
  layerRef: RefObject<HTMLElement | null>,
  place: (anchor: DOMRect, size: { width: number; height: number }) => Position,
) {
  const update = () => {
    const anchor = anchorRef.current;
    const layer = layerRef.current;
    if (!enabled || !anchor || !layer || typeof layer.showPopover !== 'function') {
      return;
    }

    if (!layer.hasAttribute('popover')) {
      layer.setAttribute('popover', 'manual');
      layer.showPopover();
    }

    const anchorRect = anchor.getBoundingClientRect();
    const { top, left, width } = place(anchorRect, { width: layer.offsetWidth, height: layer.offsetHeight });
    Object.assign(layer.style, {
      position: 'fixed',
      transform: 'none',
      right: 'auto',
      bottom: 'auto',
      top: `${top}px`,
      left: `${left}px`,
      ...(width === undefined ? {} : { width: `${width}px` }),
    });
  };

  // Every render: the content, and with it the size, may have changed.
  useIsomorphicLayoutEffect(update);

  useEffect(() => {
    if (!enabled) {
      return undefined;
    }

    // `capture` also catches scrolling inside a parent.
    window.addEventListener('scroll', update, true);
    window.addEventListener('resize', update);
    return () => {
      window.removeEventListener('scroll', update, true);
      window.removeEventListener('resize', update);
    };
  });
}

/** Below the anchor, or above it when only that side has room. Never past the side edges of the window. */
export function placeMenu(
  anchor: DOMRect,
  size: { width: number; height: number },
  { offset, align = 'left' }: { offset: number; align?: 'left' | 'right' },
): Position {
  const gap = offset - anchor.height;
  const below = anchor.top + offset;
  const above = anchor.top - gap - size.height;
  const left = align === 'right' ? anchor.right - size.width : anchor.left;

  return {
    top: below + size.height > window.innerHeight && above >= 0 ? above : below,
    left: Math.max(0, Math.min(left, document.documentElement.clientWidth - size.width)),
  };
}
