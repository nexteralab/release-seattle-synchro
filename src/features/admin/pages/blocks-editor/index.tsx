import { useBlocker } from '@tanstack/react-router'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Loader2, Plus, RotateCcw } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { Button } from '#/components/ui/button'
import { useConfirm } from '#/components/confirm-dialog'
import { publishDraft } from '#/features/site-blocks/preview'
import { savePageBlocks } from '#/features/site-blocks/page-blocks.service'
import { blockWithDefaults, newBlockId, pageBlocksInput, type BlockType, type BuilderPath, type PageBlock } from '#/lib/page-blocks'
import { AddBlockDialog } from './add-block-dialog'
import { BlockCard } from './block-card'
import { issuesByPath } from './fields'

/**
 * Secciones de una página (patrón de bison / Cleaning Paradise): agregar, quitar, reordenar,
 * ocultar y editar. Cada cambio va a la vista previa al instante; "Save and publish" lo lleva al sitio.
 * `onFocus`: sección abierta, para que la vista previa haga scroll hasta ella.
 */
export function SectionsEditor({ path, saved, design, onFocus }: { path: BuilderPath; saved: PageBlock[] | null; /** Lo publicado antes del constructor. */ design: PageBlock[]; onFocus: (id: string | null) => void }) {
  const qc = useQueryClient()
  const initial = saved ?? design
  const [blocks, setBlocks] = useState<PageBlock[]>(initial)
  const [base, setBase] = useState(() => JSON.stringify(initial))
  const [open, setOpen] = useState<string | null>(null)
  const [insertAt, setInsertAt] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [showErrors, setShowErrors] = useState(false)
  const dirty = JSON.stringify(blocks) !== base

  const save = useMutation({
    mutationFn: () => savePageBlocks(path, blocks),
    onSuccess: (rows) => {
      setBase(JSON.stringify(rows))
      setShowErrors(false)
      qc.invalidateQueries({ queryKey: ['page-blocks'] })
      toast.success('Page published. It is live on the site now.')
    },
    onError: (e) => setError(e instanceof Error ? e.message : 'Could not save'),
  })
  const disabled = save.isPending

  // Vista previa en vivo.
  useEffect(() => {
    const t = setTimeout(() => publishDraft(path, blocks), 200)
    return () => clearTimeout(t)
  }, [blocks, path])
  useEffect(() => onFocus(open), [open]) // eslint-disable-line react-hooks/exhaustive-deps

  const [confirmDialog, confirm] = useConfirm()
  useBlocker({ shouldBlockFn: async () => dirty && !(await confirm({ title: 'Leave without saving?', description: 'You have unsaved changes to this page. They will be lost.', confirmLabel: 'Leave', cancelLabel: 'Stay', destructive: true })), enableBeforeUnload: () => dirty })

  const check = useMemo(() => pageBlocksInput.safeParse({ blocks }), [blocks])
  const issues = check.success ? [] : check.error.issues

  const update = (i: number, b: PageBlock) => setBlocks((bs) => bs.map((x, j) => (j === i ? b : x)))
  const move = (i: number, d: -1 | 1) =>
    setBlocks((bs) => {
      const n = [...bs]
      ;[n[i], n[i + d]] = [n[i + d], n[i]]
      return n
    })
  const insert = (t: BlockType) => {
    const b = blockWithDefaults(t)
    const at = insertAt ?? blocks.length
    setBlocks((bs) => [...bs.slice(0, at), b, ...bs.slice(at)])
    setOpen(b.id)
    setInsertAt(null)
  }

  const submit = () => {
    setError(null)
    if (!check.success) {
      setShowErrors(true)
      setOpen(blocks[issues[0]?.path[1] as number]?.id ?? null)
      return setError('Some sections need attention. They are marked in red.')
    }
    save.mutate()
  }

  const AddHere = ({ at }: { at: number }) => (
    <button
      type="button"
      onClick={() => setInsertAt(at)}
      className="group flex w-full items-center gap-2 py-1 text-xs font-medium text-muted-foreground hover:text-primary"
      disabled={disabled}
    >
      <span className="h-px flex-1 bg-border group-hover:bg-primary/40" />
      <Plus className="size-3.5" /> Add section here
      <span className="h-px flex-1 bg-border group-hover:bg-primary/40" />
    </button>
  )

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-sm text-muted-foreground">
          {saved ? 'Top to bottom, as on the page. Click a section to edit it.' : 'Showing the original design. Edit any section to start.'}
        </p>
        <div className="flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={disabled}
            onClick={async () => {
              // No es destructivo: nada se publica hasta Save.
              if (await confirm({ title: 'Reset to the original design?', description: 'Every section is replaced with the original design. Nothing is published until you save.', confirmLabel: 'Reset' }))
                (setBlocks(structuredClone(design)), setOpen(null))
            }}
          >
            <RotateCcw /> Reset to design
          </Button>
          <Button type="button" size="sm" onClick={submit} disabled={disabled || !dirty}>
            {save.isPending && <Loader2 className="animate-spin" />}
            {save.isPending ? 'Publishing...' : dirty ? 'Save and publish' : 'Published'}
          </Button>
        </div>
      </div>
      {error && <p className="rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-destructive">{error}</p>}
      <div className="space-y-1">
        <AddHere at={0} />
        {blocks.map((b, i) => (
          <div key={b.id} className="space-y-1">
            <BlockCard
              block={b}
              index={i}
              count={blocks.length}
              open={open === b.id}
              errors={showErrors ? issuesByPath(issues, i) : {}}
              disabled={disabled}
              onToggle={() => setOpen(open === b.id ? null : b.id)}
              onChange={(nb) => update(i, nb)}
              onMove={(d) => move(i, d)}
              onDuplicate={() => setBlocks((bs) => [...bs.slice(0, i + 1), { ...structuredClone(b), id: newBlockId() }, ...bs.slice(i + 1)])}
              onRemove={async () => {
                const ok = await confirm({ title: 'Remove this section?', description: 'Nothing is published until you save.', confirmLabel: 'Remove', destructive: true })
                if (ok) setBlocks((bs) => bs.filter((x) => x.id !== b.id))
              }}
            />
            <AddHere at={i + 1} />
          </div>
        ))}
      </div>
      <AddBlockDialog open={insertAt !== null} onOpenChange={(o) => !o && setInsertAt(null)} onPick={insert} />
      {confirmDialog}
    </div>
  )
}
