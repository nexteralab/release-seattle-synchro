import { Link, useNavigate } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { Button } from '#/components/ui/button'
import { ArticleEditor } from '../components/ArticleEditor'
import { useCreateNews, useUpdateNews } from './hooks/use-news'
import { uploadNewsCoverImage, NEWS_CATEGORIES, type NewsItem } from './services/news.service'
import { DeleteNewsDialog } from './components/DeleteNewsDialog'

/** Editor de una noticia: el mismo editor del blog, con categoría. */
export function NewsFormPage({ news }: { news?: NewsItem | null }) {
  const navigate = useNavigate()
  const create = useCreateNews()
  const update = useUpdateNews()
  const saved = news ?? null

  return (
    <ArticleEditor
      kind="news"
      item={saved}
      pending={create.isPending || update.isPending}
      save={(payload) => (saved ? update.mutateAsync({ id: saved.id, payload }) : create.mutateAsync({ category: null, ...payload }))}
      onCreated={(row) => navigate({ to: '/app/news/$newsId', params: { newsId: row.id }, replace: true })}
      upload={uploadNewsCoverImage}
      categories={NEWS_CATEGORIES}
      backLink={
        <Button asChild variant="ghost" size="sm">
          <Link to="/app/news"><ArrowLeft /> All news</Link>
        </Button>
      }
      deleteDialog={({ open, onClose, onDeleted }) => (
        <DeleteNewsDialog item={open ? saved : null} onClose={onClose} onDeleted={onDeleted} />
      )}
      onDeleted={() => navigate({ to: '/app/news' })}
    />
  )
}
