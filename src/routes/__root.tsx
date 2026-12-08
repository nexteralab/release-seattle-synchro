import { HeadContent, Outlet, Scripts, createRootRouteWithContext } from '@tanstack/react-router'
import { NuqsAdapter } from 'nuqs/adapters/tanstack-router'

import appCss from '../styles.css?url'

import { QueryClientProvider, type QueryClient } from '@tanstack/react-query'
import GeneralError from '#/components/errors/general-error'
import NotFoundError from '#/components/errors/not-found-error'
import { Toaster } from 'sonner'
import { HomeAnnouncementModal } from '#/components/HomeAnnouncementModal'

interface MyRouterContext {
  queryClient: QueryClient
}

const THEME_INIT_SCRIPT = `(function(){try{var stored=window.localStorage.getItem('vite-ui-theme');var mode=(stored==='light'||stored==='dark'||stored==='system')?stored:'system';var prefersDark=window.matchMedia('(prefers-color-scheme: dark)').matches;var resolved=mode==='system'?(prefersDark?'dark':'light'):mode;var root=document.documentElement;root.classList.remove('light','dark');root.classList.add(resolved);root.style.colorScheme=resolved;}catch(e){}})();`

export const Route = createRootRouteWithContext<MyRouterContext>()({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Seattle Synchro ',
      },
    ],
    links: [
      {
        rel: 'stylesheet',
        href: appCss,
      },
      // Fuente de los títulos: se pide de una vez para que no salten de fuente al cargar.
      { rel: 'preload', href: '/fonts/TikTokSans-Variable.woff2', as: 'font', type: 'font/woff2', crossOrigin: 'anonymous' },
      // Google prefiere el icono más grande y cuadrado que encuentre, y prueba
      // /favicon.ico en la raíz aunque no esté enlazado. Por eso se declaran
      // todos y se enlaza el manifest.
      { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico', sizes: '48x48' },
      { rel: 'icon', type: 'image/png', href: '/icon-192.png', sizes: '192x192' },
      { rel: 'apple-touch-icon', href: '/apple-touch-icon.png', sizes: '180x180' },
      { rel: 'manifest', href: '/manifest.json' },
    ],
  }),
  component: RootDocument,
  errorComponent: GeneralError,
  notFoundComponent: NotFoundError,
})

function RootDocument() {
  const { queryClient } = Route.useRouteContext()
  return (
    <QueryClientProvider client={queryClient}>
      <html lang="en" suppressHydrationWarning>
        <head>
          <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
          <noscript>
            <style>{`
              [style*="opacity: 0"],[style*="opacity:0"]{opacity:1!important}
              [style*="transform"][style*="translate"],[style*="transform"][style*="scale"],[style*="transform"][style*="matrix"]{transform:none!important}
              [style*="filter"][style*="blur"]{filter:none!important}
            `}</style>
          </noscript>
          <HeadContent />
          <script async src="https://www.googletagmanager.com/gtag/js?id=G-V7BWXCZKFX"></script>
          <script
            dangerouslySetInnerHTML={{
              __html: `
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', 'G-V7BWXCZKFX');
              `,
            }}
          />
          <script
            dangerouslySetInnerHTML={{
              __html: `window.traks=window.traks||function(){(window.traks.q=window.traks.q||[]).push(arguments)}`,
            }}
          />
          <script defer data-site="pb_live_aizr3txpzmgjs48vqiyc8d8x" src="https://traks-collect.nexteralab.workers.dev/t.js"></script>
        </head>
        <body className="antialiased [overflow-wrap:anywhere]" suppressContentEditableWarning>
          {/* nuqs guarda el estado de los filtros en la URL: sobrevive al
              refresco y el enlace se puede compartir tal cual. */}
          <NuqsAdapter>
            <Outlet />
          </NuqsAdapter>
          <Toaster
            position="bottom-right"
            richColors
          />
          <HomeAnnouncementModal />
          <Scripts />
        </body>
      </html>
    </QueryClientProvider>
  )
}
