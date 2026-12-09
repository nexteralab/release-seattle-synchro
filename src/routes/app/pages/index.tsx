import { createFileRoute } from '@tanstack/react-router'
import { MainLayout } from '#/components/Layout/Main'
import { PagesListPage } from '#/features/admin/pages/PagesListPage'

export const Route = createFileRoute('/app/pages/')({
  component: () => (
    <MainLayout>
      <PagesListPage />
    </MainLayout>
  ),
})
