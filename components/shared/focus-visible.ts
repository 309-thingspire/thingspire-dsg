/**
 * Whether the browser itself would draw a focus ring on this element: yes after Tab or an arrow key,
 * no after a mouse click. Pass `event.target` from a focus handler.
 */
export function isFocusVisible(target: EventTarget): boolean {
  try {
    return (target as Element).matches(':focus-visible');
  } catch {
    // Older jsdom does not know the selector.
    return true;
  }
}
