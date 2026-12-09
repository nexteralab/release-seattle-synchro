import { useEffect, useState } from 'react'
import type { PageBlock } from '#/lib/page-blocks'

// Vista previa en vivo del admin (igual que Cleaning Paradise). El editor (mismo origen)
// escribe el borrador en localStorage y avisa por BroadcastChannel; la página pública abierta
// en un iframe con ?cms-preview lo aplica encima de lo guardado. Nada se guarda hasta "Save".

export const PREVIEW_PARAM = 'cms-preview'
const KEY = 'cms-preview-draft'
const CHANNEL = 'cms-preview'

type Draft = Record<string, PageBlock[]>

export const isPreview = () => typeof window !== 'undefined' && new URLSearchParams(window.location.search).has(PREVIEW_PARAM)

function readDraft(): Draft {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? '{}') as Draft
  } catch {
    return {}
  }
}

/** Editor → preview: reemplaza el borrador de `path` y avisa a los iframes abiertos. */
export function publishDraft(path: string, blocks: PageBlock[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ ...readDraft(), [path]: blocks }))
    new BroadcastChannel(CHANNEL).postMessage('draft')
  } catch {
    // sin localStorage (modo privado estricto): el preview muestra lo guardado
  }
}

export function clearDraft() {
  try {
    localStorage.removeItem(KEY)
    new BroadcastChannel(CHANNEL).postMessage('draft')
  } catch {}
}

/** En la página pública: lo guardado, o el borrador del editor si se abrió como vista previa. */
export function usePageDraft(path: string, saved: PageBlock[]): PageBlock[] {
  const [draft, setDraft] = useState<PageBlock[] | null>(null)
  useEffect(() => {
    if (!isPreview()) return
    const read = () => setDraft(readDraft()[path] ?? null)
    read()
    const ch = new BroadcastChannel(CHANNEL)
    ch.onmessage = read
    return () => ch.close()
  }, [path])
  return draft ?? saved
}
