'use client'

import { useEffect, useRef, useState, type RefObject } from 'react'
import CopyButton from '@/app/_components/copy-button'
import { getPreviewComponent } from '@/lib/preview-registry'

type Tab = 'preview' | 'code'

/* Zooms every [data-preview-fit] element in the panel down to the panel width
 * when its content is wider, so fixed-width components (a 1440px navigation
 * bar, a 400px card) shrink to fit instead of overflowing or scrolling.
 * `zoom` scales layout as well as paint, so the height shrinks with it. Runs
 * again when the panel resizes or the preview re-renders a variant. */
function usePreviewFit(panelRef: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const panel = panelRef.current
    if (!panel) return
    let frame = 0
    let retry = 0
    const fit = () => {
      frame = 0
      let waiting = false
      for (const el of panel.querySelectorAll<HTMLElement>('[data-preview-fit]')) {
        // The preview is lazy, so React may hydrate it after this runs. A style
        // written before then makes the server and client markup differ; wait
        // until React has claimed the node (it sets a __reactFiber$ key).
        if (!Object.keys(el).some((key) => key.startsWith('__reactFiber$'))) {
          waiting = true
          continue
        }
        el.style.zoom = ''
        const available = el.clientWidth
        const natural = el.scrollWidth
        // A hidden panel (Code tab open) measures 0: leave it unzoomed.
        if (available > 0 && natural > available + 1) el.style.zoom = String(available / natural)
      }
      // Drop the records for the zoom writes above, or they would re-run fit.
      mutations.takeRecords()
      if (waiting) retry = window.setTimeout(schedule, 100)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(fit)
    }
    const mutations = new MutationObserver(schedule)
    mutations.observe(panel, { childList: true, subtree: true, attributes: true, characterData: true })
    const resize = new ResizeObserver(schedule)
    resize.observe(panel)
    schedule()
    return () => {
      cancelAnimationFrame(frame)
      window.clearTimeout(retry)
      mutations.disconnect()
      resize.disconnect()
    }
  }, [panelRef])
}

export default function PreviewCodeTabs({
  slug,
  code,
}: {
  slug: string
  code: string
}) {
  const [tab, setTab] = useState<Tab>('preview')
  const Preview = getPreviewComponent(slug)
  const previewRef = useRef<HTMLDivElement>(null)
  usePreviewFit(previewRef)

  return (
    <div className="pc-tabs" role="region" aria-label="Component example">
      <div className="pc-tabs__bar" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'preview'}
          className={`pc-tabs__tab${tab === 'preview' ? ' is-active' : ''}`}
          onClick={() => setTab('preview')}
        >
          Preview
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'code'}
          className={`pc-tabs__tab${tab === 'code' ? ' is-active' : ''}`}
          onClick={() => setTab('code')}
        >
          Code
        </button>
        <span className="pc-tabs__spacer" />
      </div>

      <div
        ref={previewRef}
        role="tabpanel"
        className={`pc-tabs__panel pc-tabs__preview${tab === 'preview' ? ' is-active' : ''}`}
      >
        {Preview ? (
          <Preview />
        ) : (
          <p style={{ color: 'hsl(var(--muted-foreground))' }}>
            Preview is not available for this component.
          </p>
        )}
      </div>

      <div
        role="tabpanel"
        className={`pc-tabs__panel pc-tabs__code${tab === 'code' ? ' is-active' : ''}`}
        style={{ position: 'relative' }}
      >
        <pre><code>{code}</code></pre>
        <CopyButton text={code} className="code-block__copy" />
      </div>
    </div>
  )
}
