import { StoreFooter } from '#/components/Footer'
import { NavbarHomePage } from '#/components/Navbar'
import { CookieBanner } from '#/components/CookieBanner'
import { createFileRoute, Outlet } from '@tanstack/react-router'
import { usePageAnalytics } from '#/features/analytics/use-page-analytics'
import { getSavedSeo } from '#/features/site-blocks/page-seo.service'
import { getAnnouncement } from '#/features/site-blocks/announcement.service'
import { AnnouncementModal } from '#/components/AnnouncementModal'

export const Route = createFileRoute('/_public')({
    // SEO editado en Admin › Pages: va en el context para que withSeo lo lea en el head de cada página.
    // El aviso emergente (Admin › Pop-up) viaja igual.
    beforeLoad: async ({ context }) => {
        const [savedSeo, announcement] = await Promise.all([
            context.queryClient.fetchQuery({ queryKey: ['page-seo'], queryFn: getSavedSeo, staleTime: 60_000 }),
            context.queryClient.fetchQuery({ queryKey: ['announcement'], queryFn: getAnnouncement, staleTime: 60_000 }),
        ])
        return { savedSeo, announcement }
    },
    component: PublicRoute,
})

function PublicRoute() {
    // Un pageview por navegación en todo el sitio público.
    usePageAnalytics()
    const { announcement } = Route.useRouteContext()

    return <div className="flex min-h-screen flex-col bg-black">
        <NavbarHomePage />
        <main className="flex-1 mt-[68px]">
            <Outlet />
            {/* <WhatsAppChat /> */}
        </main>
        <StoreFooter />
        <CookieBanner />
        <AnnouncementModal saved={announcement} />
    </div>
}
