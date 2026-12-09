import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useBlocker, useRouter } from '@tanstack/react-router'
import { Loader2 } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { toast } from 'sonner'
import { useConfirm } from '#/components/confirm-dialog'
import { ANNOUNCEMENT_PREVIEW_PARAM, publishAnnouncementDraft } from '#/components/AnnouncementModal'
import { Button } from '#/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '#/components/ui/card'
import { Label } from '#/components/ui/label'
import { Switch } from '#/components/ui/switch'
import { getAnnouncement, saveAnnouncement } from '#/features/site-blocks/announcement.service'
import { announcementSchema, type SavedAnnouncement } from '#/lib/announcement'
import { FieldForm } from '../pages/blocks-editor/field-form'
import type { Json } from '#/lib/page-blocks'

type Obj = { [k: string]: Json }
const pick = (keys: string[]) => announcementSchema.pick(Object.fromEntries(keys.map((k) => [k, true])) as never)
const CONTENT = pick(['eyebrow', 'badge', 'title', 'text', 'image', 'imageSide', 'button', 'dismissLabel'])
const WHEN = pick(['pages', 'paths', 'startsOn', 'endsOn', 'delay', 'frequency'])

/** Admin › Pop-up: el aviso emergente del sitio, con vista previa en vivo. */
export function AnnouncementPage() {
  const q = useQuery({ queryKey: ['announcement'], queryFn: getAnnouncement })
  if (q.isPending || !q.data) return <div className="flex justify-center py-24"><Loader2 className="animate-spin text-muted-foreground" /></div>
  return <Editor saved={q.data} />
}

function Editor({ saved }: { saved: SavedAnnouncement }) {
  const [value, setValue] = useState<SavedAnnouncement>(saved)
  const [showAgain, setShowAgain] = useState(false)
  const [showErrors, setShowErrors] = useState(false)
  const [confirmDialog, confirm] = useConfirm()
  const queryClient = useQueryClient()
  const router = useRouter()
  const dirty = JSON.stringify(value) !== JSON.stringify(saved) || showAgain

  useEffect(() => {
    const t = setTimeout(() => publishAnnouncementDraft(value), 200)
    return () => clearTimeout(t)
  }, [value])
  useBlocker({
    shouldBlockFn: async () =>
      dirty && !(await confirm({ title: 'Leave without saving?', description: 'Your changes to the pop-up will be lost.', confirmLabel: 'Leave', cancelLabel: 'Stay', destructive: true })),
    enableBeforeUnload: () => dirty,
  })

  const check = useMemo(() => announcementSchema.safeParse(value), [value])
  const errors = showErrors && !check.success ? Object.fromEntries(check.error.issues.map((i) => [i.path.join('.'), i.message])) : {}

  const save = useMutation({
    mutationFn: () => saveAnnouncement(value, showAgain),
    onSuccess: (next) => {
      queryClient.setQueryData(['announcement'], next)
      setValue(next)
      setShowAgain(false)
      setShowErrors(false)
      router.invalidate()
      toast.success('Pop-up saved')
    },
    onError: (e) => toast.error(e instanceof Error ? e.message : 'Could not save'),
  })
  const submit = () => (check.success ? save.mutate() : (setShowErrors(true), toast.error('Check the highlighted fields')))
  const set = (patch: Obj) => setValue((v) => ({ ...v, ...patch }) as SavedAnnouncement)
  const ctx = { errors, disabled: save.isPending }

  return (
    <div className="space-y-4">
      {confirmDialog}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="space-y-1">
          <h2 className="text-2xl font-bold tracking-tight">Pop-up</h2>
          <p className="text-sm text-muted-foreground">The announcement that opens over the public site.</p>
        </div>
        <Button onClick={submit} disabled={save.isPending || !dirty}>
          {save.isPending && <Loader2 className="animate-spin" />}
          {save.isPending ? 'Saving...' : dirty ? 'Save and publish' : 'Published'}
        </Button>
      </div>

      <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
        <div className="min-w-0 space-y-6">
          <Card>
            <CardContent className="flex items-center justify-between gap-4 pt-6">
              <div className="space-y-1">
                <Label htmlFor="pop-enabled">Show the pop-up</Label>
                <p className="text-sm text-muted-foreground">Off = nobody sees it. Your texts are kept.</p>
              </div>
              <Switch id="pop-enabled" checked={value.enabled} disabled={save.isPending} onCheckedChange={(enabled) => set({ enabled })} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Content</CardTitle>
              <CardDescription>Title: wrap words in *stars* to highlight them, Enter for a new line.</CardDescription>
            </CardHeader>
            <CardContent>
              <FieldForm schema={CONTENT} value={value as unknown as Obj} onChange={set} path="" ctx={ctx} />
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>When and where</CardTitle>
              <CardDescription>Dates use the visitor's day. Visitors who close it don't see it again, depending on "How often".</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <FieldForm schema={WHEN} value={value as unknown as Obj} onChange={set} path="" ctx={ctx} />
              <div className="flex items-start justify-between gap-4 rounded-md border p-4">
                <div className="space-y-1">
                  <Label htmlFor="pop-again">Show it again to everyone</Label>
                  <p className="text-sm text-muted-foreground">On save, people who already closed it will see it again. Use it for a new announcement.</p>
                </div>
                <Switch id="pop-again" checked={showAgain} disabled={save.isPending} onCheckedChange={setShowAgain} />
              </div>
            </CardContent>
          </Card>
        </div>
        <div className="hidden xl:block">
          <div className="sticky top-20 h-[calc(100svh-7rem)] overflow-hidden rounded-lg border bg-muted/40">
            <div className="border-b bg-background px-3 py-2 text-xs font-medium text-muted-foreground">
              Live preview · always open here, unsaved changes included
            </div>
            <iframe title="Pop-up preview" src={`/?${ANNOUNCEMENT_PREVIEW_PARAM}=1`} className="h-full w-full border-0 bg-white" />
          </div>
        </div>
      </div>
    </div>
  )
}
