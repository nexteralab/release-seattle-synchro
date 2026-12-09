import { ImageIcon, Trash2 } from 'lucide-react'
import { useState } from 'react'
import { Button } from '#/components/ui/button'
import { uploadMedia } from '#/lib/media'
import { cn } from '#/lib/utils'
import { ImagePickerDialog } from '../components/ImagePickerDialog'

const upload = (file: File) => uploadMedia('pages', file)

/** Foto de una sección: subir o elegir de la biblioteca (carpeta "pages" en R2). */
export function ImageField({ value, onChange, disabled, aspect = 'aspect-video' }: { value: string; onChange: (src: string) => void; alt?: string; disabled?: boolean; aspect?: string }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      {value ? (
        <div className="relative overflow-hidden rounded-lg border border-border bg-muted">
          <img src={value} alt="" className={cn('w-full object-contain', aspect)} />
          <div className="absolute top-2 right-2 flex gap-1.5">
            <Button type="button" size="sm" variant="secondary" disabled={disabled} onClick={() => setOpen(true)}>Replace</Button>
            <Button type="button" size="icon-sm" variant="secondary" disabled={disabled} onClick={() => onChange('')} aria-label="Remove image"><Trash2 /></Button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          disabled={disabled}
          onClick={() => setOpen(true)}
          className={cn('flex w-full flex-col items-center justify-center gap-2 rounded-lg border border-dashed border-border text-sm text-muted-foreground transition-colors hover:bg-muted', aspect)}
        >
          <ImageIcon className="size-5" /> Choose image
        </button>
      )}
      <ImagePickerDialog open={open} onClose={() => setOpen(false)} onSelect={(url) => { onChange(url); setOpen(false) }} onUpload={upload} bucket="pages" title="Choose image" />
    </>
  )
}
