import { Fragment, type ReactNode } from 'react'

/** Título del admin: *estrellas* = palabras en verde, Enter = <br />. Texto plano, nunca HTML. */
export function Rich({ text, accent }: { text: string; accent?: (children: ReactNode, key: number) => ReactNode }) {
  return text.split('*').map((part, i) => {
    const lines = part.split('\n').map((l, j) => (
      <Fragment key={j}>
        {j > 0 && <br />}
        {l}
      </Fragment>
    ))
    if (i % 2 === 0) return <Fragment key={i}>{lines}</Fragment>
    return accent ? accent(lines, i) : <span key={i} className="text-primary">{lines}</span>
  })
}

/** Párrafos separados por una línea en blanco. */
export const paragraphs = (text: string) => text.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean)

const SAFE_HREF = /^(\/(?!\/)|#|https?:\/\/|mailto:|tel:)/i

/** Una línea con [texto](/link) y **negrita**. Links solo a rutas seguras; nunca HTML. */
export function Inline({ text, linkClass = 'underline underline-offset-2' }: { text: string; linkClass?: string }) {
  const out: ReactNode[] = []
  const re = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*/g
  let last = 0
  for (let m = re.exec(text); m; m = re.exec(text)) {
    if (m.index > last) out.push(text.slice(last, m.index))
    if (m[3] !== undefined) out.push(<strong key={m.index} className="font-bold">{m[3]}</strong>)
    else if (SAFE_HREF.test(m[2])) {
      const external = /^https?:/i.test(m[2])
      out.push(<a key={m.index} href={m[2]} className={linkClass} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>{m[1]}</a>)
    } else out.push(m[1])
    last = m.index + m[0].length
  }
  if (last < text.length) out.push(text.slice(last))
  return <>{out}</>
}

/** Texto largo del admin: párrafos + links + negrita. */
export function RichText({ text, className, linkClass }: { text: string; className?: string; linkClass?: string }) {
  return (
    <>
      {paragraphs(text).map((p, i) => (
        <p key={i} className={className}>
          <Inline text={p} linkClass={linkClass} />
        </p>
      ))}
    </>
  )
}

/** Enlace del admin: rutas internas o externas (estas en otra pestaña). */
export function SiteLink({ href, className, children }: { href: string; className?: string; children: ReactNode }) {
  const external = /^https?:/i.test(href)
  return (
    <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noopener' } : {})}>
      {children}
    </a>
  )
}

/** URL de embed de YouTube/Vimeo, o null si no se reconoce. */
export function videoEmbed(url: string): string | null {
  const yt = url.match(/(?:youtu\.be\/|[?&]v=|embed\/|shorts\/)([\w-]{11})/)
  if (yt) return `https://www.youtube-nocookie.com/embed/${yt[1]}`
  const vimeo = url.match(/vimeo\.com\/(?:video\/)?(\d+)/)
  return vimeo ? `https://player.vimeo.com/video/${vimeo[1]}` : null
}
