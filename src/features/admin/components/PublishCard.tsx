import { useEffect, useState, type ReactNode } from 'react'
import { CalendarClock, ExternalLink, Send, Trash2, Undo2 } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { Badge } from '#/components/ui/badge'
import { Card, CardAction, CardContent, CardHeader, CardTitle } from '#/components/ui/card'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '#/components/ui/dialog'
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from '#/components/ui/alert-dialog'
import { Input } from '#/components/ui/input'
import { Label } from '#/components/ui/label'
import { Spinner } from '#/components/ui/spinner'

/** Qué hace el guardado con la publicación; 'keep' = no la toca. */
export type PublishAction = { published: boolean; published_at: string | null } | 'keep'
export type PostState = 'draft' | 'scheduled' | 'published'

type Publishable = { slug: string; published: boolean; published_at: string | null }

export const postState = (p: Pick<Publishable, 'published' | 'published_at'>): PostState =>
  !p.published ? 'draft' : p.published_at && p.published_at > new Date().toISOString() ? 'scheduled' : 'published'

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

const formatWhen = (iso?: string | null) =>
  iso ? new Date(iso).toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }) : ''

/** ISO → valor de <input type="datetime-local"> en hora local. */
const toLocalInput = (iso?: string | null) => {
  const d = iso ? new Date(iso) : new Date(Date.now() + 60 * 60 * 1000)
  return new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
}

const STATE_BADGE: Record<PostState, { label: string; variant: 'default' | 'secondary' | 'outline' }> = {
  draft: { label: 'Draft', variant: 'secondary' },
  scheduled: { label: 'Scheduled', variant: 'outline' },
  published: { label: 'Published', variant: 'default' },
}

interface Props {
  /** Artículo guardado (null = nuevo, aún sin guardar). */
  post: Publishable | null
  /** Ruta pública sin el slug, p. ej. "/team/blog". */
  publicBase: string
  /** Botón de vista previa (lo arma quien conoce la ruta). */
  preview?: ReactNode
  /** "post", "news"… para los textos. */
  noun: string
  dirty: boolean
  pending: boolean
  onSave: (action: PublishAction, message: string) => void
  onDelete: () => void
}

/** Estado + Save draft / Publish now / Schedule / Unpublish / Delete. */
export function PublishCard({ post, publicBase, preview, noun, dirty, pending, onSave, onDelete }: Props) {
  const state = post ? postState(post) : 'draft'
  const [running, setRunning] = useState<string | null>(null)
  const [scheduleOpen, setScheduleOpen] = useState(false)
  const [unpublishOpen, setUnpublishOpen] = useState(false)
  useEffect(() => {
    if (!pending) setRunning(null)
  }, [pending])

  const run = (key: string, action: PublishAction, message: string) => (setRunning(key), onSave(action, message))
  const spin = (key: string) => pending && running === key ? <Spinner /> : null

  return (
    <Card>
      <CardHeader>
        <CardTitle>Publish</CardTitle>
        <CardAction>
          {post
            ? <Badge variant={STATE_BADGE[state].variant}>{STATE_BADGE[state].label}</Badge>
            : <span className="text-xs text-muted-foreground">Not saved yet</span>}
        </CardAction>
      </CardHeader>
      <CardContent className="space-y-3">
        <p className="text-sm text-muted-foreground">
          {state === 'draft' && 'Draft: only admins can see it.'}
          {state === 'scheduled' && <>Goes live on {formatWhen(post?.published_at)}.</>}
          {state === 'published' && <>Live since {formatWhen(post?.published_at)}.</>}
          {dirty && <span className="block font-medium text-amber-600">You have unsaved changes.</span>}
        </p>

        {post && preview}
        {state === 'published' && post && (
          <Button asChild variant="outline" size="sm" className="w-full">
            <a href={`${publicBase}/${post.slug}`} target="_blank" rel="noreferrer">
              <ExternalLink /> View on site
            </a>
          </Button>
        )}

        <div className="grid gap-2">
          {state === 'draft' ? (
            <Button type="button" variant="outline" disabled={pending} onClick={() => run('draft', { published: false, published_at: null }, 'Draft saved')}>
              {spin('draft')} Save draft
            </Button>
          ) : (
            <Button type="button" disabled={pending || !dirty} onClick={() => run('keep', 'keep', state === 'published' ? 'Changes are live' : 'Changes saved')}>
              {spin('keep')} Save changes
            </Button>
          )}
          {state !== 'published' && (
            <Button
              type="button"
              variant={state === 'draft' ? 'default' : 'outline'}
              disabled={pending}
              onClick={() => run('publish', { published: true, published_at: new Date().toISOString() }, `${cap(noun)} published`)}
            >
              {spin('publish') ?? <Send />} Publish now
            </Button>
          )}
          {state !== 'published' && (
            <Button type="button" variant="outline" disabled={pending} onClick={() => setScheduleOpen(true)}>
              {spin('schedule') ?? <CalendarClock />} {state === 'scheduled' ? 'Reschedule' : 'Schedule'}
            </Button>
          )}
          {state !== 'draft' && (
            <Button type="button" variant="ghost" disabled={pending} onClick={() => setUnpublishOpen(true)}>
              {spin('unpublish') ?? <Undo2 />} Unpublish
            </Button>
          )}
          {post && (
            <Button type="button" variant="ghost" className="text-destructive hover:text-destructive" disabled={pending} onClick={onDelete}>
              <Trash2 /> Delete {noun}
            </Button>
          )}
        </div>
      </CardContent>

      <ScheduleDialog
        open={scheduleOpen}
        onOpenChange={setScheduleOpen}
        initial={state === 'scheduled' ? post?.published_at : null}
        onConfirm={(iso) => {
          setScheduleOpen(false)
          run('schedule', { published: true, published_at: iso }, `Scheduled for ${formatWhen(iso)}`)
        }}
      />

      <AlertDialog open={unpublishOpen} onOpenChange={setUnpublishOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Unpublish this {noun}?</AlertDialogTitle>
            <AlertDialogDescription>
              It goes back to draft and disappears from the site and from Google. Its URL shows “page not found” until you publish it again.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => run('unpublish', { published: false, published_at: null }, `${cap(noun)} unpublished`)}>
              Unpublish
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  )
}

function ScheduleDialog({ open, onOpenChange, initial, onConfirm }: {
  open: boolean
  onOpenChange: (o: boolean) => void
  initial?: string | null
  onConfirm: (iso: string) => void
}) {
  const [value, setValue] = useState('')
  useEffect(() => {
    if (open) setValue(toLocalInput(initial))
  }, [open, initial])
  const ms = value ? new Date(value).getTime() : NaN
  const invalid = !Number.isFinite(ms) || ms <= Date.now()

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-sm">
        <DialogHeader>
          <DialogTitle>Schedule</DialogTitle>
          <DialogDescription>It shows up on the site automatically at this date and time (your local time).</DialogDescription>
        </DialogHeader>
        <div className="space-y-2">
          <Label htmlFor="schedule-at">Publish on</Label>
          <Input id="schedule-at" type="datetime-local" value={value} min={toLocalInput(new Date().toISOString())} onChange={(e) => setValue(e.target.value)} />
          {value && invalid && <p className="text-sm text-destructive">Pick a date and time in the future.</p>}
        </div>
        <DialogFooter>
          <Button type="button" variant="outline" onClick={() => onOpenChange(false)}>Cancel</Button>
          <Button type="button" disabled={invalid} onClick={() => onConfirm(new Date(value).toISOString())}>
            <CalendarClock /> Schedule
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
