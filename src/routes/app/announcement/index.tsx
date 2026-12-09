import { createFileRoute } from '@tanstack/react-router'
import { MainLayout } from '#/components/Layout/Main'
import { AnnouncementPage } from '#/features/admin/announcement/AnnouncementPage'

export const Route = createFileRoute('/app/announcement/')({
  component: () => (
    <MainLayout>
      <AnnouncementPage />
    </MainLayout>
  ),
})
