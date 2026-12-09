import { createFileRoute, redirect } from '@tanstack/react-router'

// Los programas se editan en Admin › Pages. Los enlaces viejos (/app/programs/<x>) llevan ahí.
// ponytail: los editores viejos siguen en src/features/admin/programs; borrarlos cuando nadie use estos enlaces.
export const Route = createFileRoute('/app/programs')({
  beforeLoad: ({ location }) => {
    const page = location.pathname.replace(/^\/app\/programs\/?/, '').replace(/\/$/, '')
    throw page
      ? redirect({ to: '/app/pages/edit', search: { path: `/programs/${page}` } })
      : redirect({ to: '/app/pages' })
  },
})
