import { Link, useNavigate } from '@tanstack/react-router'
import { ArrowLeft, Eye } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { ArticleEditor } from '../components/ArticleEditor'
import { useCreatePost, useUpdatePost } from './hooks/use-posts'
import { uploadCoverImage, type Post } from './services/posts.service'
import { DeletePostDialog } from './components/DeletePostDialog'

/** Editor de un post del blog: el editor compartido con las rutas y servicios del blog. */
export function PostFormPage({ post }: { post?: Post | null }) {
  const navigate = useNavigate()
  const create = useCreatePost()
  const update = useUpdatePost()
  const saved = post ?? null

  return (
    <ArticleEditor
      kind="blog"
      item={saved}
      pending={create.isPending || update.isPending}
      save={(payload) => (saved ? update.mutateAsync({ id: saved.id, payload }) : create.mutateAsync(payload))}
      onCreated={(row) => navigate({ to: '/app/blogs/$postId', params: { postId: row.id }, replace: true })}
      upload={uploadCoverImage}
      backLink={
        <Button asChild variant="ghost" size="sm">
          <Link to="/app/blogs"><ArrowLeft /> All posts</Link>
        </Button>
      }
      preview={saved && (
        <Button asChild variant="outline" size="sm" className="w-full">
          <Link to="/app/blogs/preview/$postId" params={{ postId: saved.id }}><Eye /> Preview (last saved version)</Link>
        </Button>
      )}
      deleteDialog={({ open, onClose, onDeleted }) => (
        <DeletePostDialog post={open ? saved : null} onClose={onClose} onDeleted={onDeleted} />
      )}
      onDeleted={() => navigate({ to: '/app/blogs' })}
    />
  )
}
