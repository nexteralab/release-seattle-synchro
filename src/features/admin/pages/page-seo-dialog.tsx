import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRouter } from '@tanstack/react-router'
import { ExternalLink, Loader2 } from 'lucide-react'
import { useState } from 'react'
import { toast } from 'sonner'
import { Button } from '#/components/ui/button'
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '#/components/ui/dialog'
import { Input } from '#/components/ui/input'
import { Label } from '#/components/ui/label'
import { Switch } from '#/components/ui/switch'
import { Textarea } from '#/components/ui/textarea'
import { useAdminAuth } from '#/features/admin/auth/use-admin-auth'
import { Counter, GooglePreview } from '#/features/admin/components/ArticleEditor'
import { savePageSeo } from '#/features/site-blocks/page-seo.service'
import { SEO_SEED, type PageSeo } from '#/lib/page-seo'
import { ImageField } from './image-field'

/** "Edit SEO" de una página: cómo sale en Google y al compartir. Arranca con lo que tiene hoy. */
export function PageSeoDialog({ path, name, saved, open, onOpenChange }: { path: string; name: string; saved?: PageSeo; open: boolean; onOpenChange: (o: boolean) => void }) {
  const seed = SEO_SEED[path]
  const [v, setV] = useState<PageSeo>(() => ({ noindex: false, ...(saved ?? seed) }))
  const isAdmin = useAdminAuth().user?.role === 'admin'
  const qc = useQueryClient()
  const router = useRouter()
  const save = useMutation({
    mutationFn: (seo: PageSeo | null) => savePageSeo(path, seo),
    onSuccess: async (_, seo) => {
      await qc.invalidateQueries({ queryKey: ['page-seo'] })
      router.invalidate() // el head del sitio toma el SEO nuevo
      toast.success(seo ? 'SEO saved' : 'SEO reset to the original')
      onOpenChange(false)
    },
    onError: (e) => toast.error(e.message),
  })
  const set = (patch: Partial<PageSeo>) => setV((p) => ({ ...p, ...patch }))

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto sm:max-w-2xl" onOpenAutoFocus={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>{name} · SEO</DialogTitle>
          <DialogDescription className="flex flex-wrap items-center gap-x-2">
            <span>seattlesynchro.com{path === '/' ? '' : path}</span>
            <a href={path} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-primary hover:underline">
              View on site <ExternalLink className="size-3" />
            </a>
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-5">
          <GooglePreview title={v.title} description={v.description} path={path} />
          <div className="space-y-2">
            <div className="flex items-center justify-between"><Label htmlFor="seo-title">Meta title</Label><Counter n={v.title.length} max={70} /></div>
            <Input id="seo-title" value={v.title} onChange={(e) => set({ title: e.target.value })} />
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between"><Label htmlFor="seo-desc">Meta description</Label><Counter n={v.description.length} max={170} /></div>
            <Textarea id="seo-desc" rows={3} value={v.description} onChange={(e) => set({ description: e.target.value })} />
          </div>
          <div className="space-y-2">
            <Label>Share image</Label>
            <p className="text-xs text-muted-foreground">Shown when the page is shared on Facebook, WhatsApp, etc.</p>
            <ImageField value={v.image} onChange={(image) => set({ image })} aspect="aspect-[1.91/1]" />
          </div>
          {isAdmin && (
            <div className="flex items-center justify-between gap-4 rounded-md border p-3">
              <div>
                <Label htmlFor="seo-noindex">Hide from Google (noindex)</Label>
                <p className="text-xs text-muted-foreground">Only admins see this.</p>
              </div>
              <Switch id="seo-noindex" checked={!!v.noindex} onCheckedChange={(noindex) => set({ noindex })} />
            </div>
          )}
        </div>

        <DialogFooter className="gap-2 sm:justify-between">
          <Button variant="ghost" disabled={!saved || save.isPending} onClick={() => save.mutate(null)}>Reset to original</Button>
          <Button disabled={save.isPending || !v.title.trim() || !v.description.trim()} onClick={() => save.mutate(v)}>
            {save.isPending && <Loader2 className="animate-spin" />} Save SEO
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
