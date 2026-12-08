import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowLeft, ExternalLink, Pencil } from 'lucide-react'
import { Badge } from '#/components/ui/badge'
import { Button } from '#/components/ui/button'
import { usePosts } from '#/features/admin/blogs/hooks/use-posts'
import { postState } from '#/features/admin/components/PublishCard'
import { BlogPostPage } from '#/features/team/blog/BlogPostPage'

export const Route = createFileRoute('/app/blogs/preview/$postId')({
  component: PreviewPostRoute,
})

const STATE_LABEL = { draft: 'Draft', scheduled: 'Scheduled', published: 'Published' } as const

/** El post como se ve en el sitio (también borradores y programados), sin salir del admin. */
function PreviewPostRoute() {
  const { postId } = Route.useParams()
  const { data: posts, isLoading } = usePosts()
  const post = posts?.find((p) => p.id === postId)

  if (isLoading) return <div className="flex items-center justify-center py-24 text-[14px] text-muted-foreground">Loading...</div>
  if (!post) return <div className="flex items-center justify-center py-24 text-[14px] text-muted-foreground">Post not found.</div>

  const state = postState(post)
  return (
    <div className="peer-[.header-fixed]/header:mt-16 flex flex-col">
      <div className="sticky top-16 z-20 flex flex-wrap items-center gap-3 border-b border-border bg-background px-6 py-3">
        <Button asChild variant="ghost" size="sm">
          <Link to="/app/blogs"><ArrowLeft /> All posts</Link>
        </Button>
        <span className="text-sm text-muted-foreground">Preview</span>
        <Badge variant={state === 'published' ? 'default' : 'secondary'}>{STATE_LABEL[state]}</Badge>
        <div className="ml-auto flex gap-2">
          {state === 'published' && (
            <Button asChild variant="outline" size="sm">
              <a href={`/team/blog/${post.slug}`} target="_blank" rel="noreferrer"><ExternalLink /> View on site</a>
            </Button>
          )}
          <Button asChild size="sm">
            <Link to="/app/blogs/$postId" params={{ postId: post.id }}><Pencil /> Edit</Link>
          </Button>
        </div>
      </div>
      {/* El artículo con el diseño público (siempre claro, como en el sitio) */}
      <div className="bg-white">
        <BlogPostPage post={post} preview />
      </div>
    </div>
  )
}
