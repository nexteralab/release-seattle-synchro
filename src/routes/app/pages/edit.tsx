import { createFileRoute } from '@tanstack/react-router'
import { MainLayout } from '#/components/Layout/Main'
import { PageEditorPage } from '#/features/admin/pages/PageEditorPage'

// La ruta de la página va en ?path= (tiene barras: /programs/beginner).
export const Route = createFileRoute('/app/pages/edit')({
  validateSearch: (s: Record<string, unknown>) => ({ path: typeof s.path === 'string' ? s.path : '/' }),
  component: PageEdit,
})

function PageEdit() {
  const { path } = Route.useSearch()
  return (
    <MainLayout>
      {/* key: cambiar de página reinicia el editor */}
      <PageEditorPage key={path} path={path} />
    </MainLayout>
  )
}
